import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../../src/lib/auth';
import { connectToDatabase } from '../../../src/lib/mongodb';
import GuestbookEntry from '../../../src/models/GuestbookEntry';

interface FallbackEntry {
  _id: string;
  name: string;
  email: string;
  image?: string;
  message: string;
  createdAt: string;
}

let memoryEntries: FallbackEntry[] = [];

/** Signers' email addresses stay on the server; visitors only learn which entries are their own. */
function toPublic<T extends { email?: string }>(entry: T, viewer?: string | null) {
  const { email, ...rest } = entry;
  return { ...rest, mine: Boolean(viewer && email && email.toLowerCase() === viewer.toLowerCase()) };
}

export async function GET() {
  try {
    const viewer = (await getServerSession(authOptions))?.user?.email;
    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      const entries = await GuestbookEntry.find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .lean();
      return NextResponse.json({ entries: entries.map((e) => toPublic(e, viewer)) });
    }

    return NextResponse.json({ entries: memoryEntries.map((e) => toPublic(e, viewer)), isDemo: true });
  } catch {
    return NextResponse.json(
      { error: 'Failed to load guestbook entries' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userEmail = session?.user?.email;

    if (!userEmail) {
      return NextResponse.json(
        { error: 'You must be signed in to leave a message.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json(
        { error: 'Message cannot be empty.' },
        { status: 400 }
      );
    }

    if (message.length > 500) {
      return NextResponse.json(
        { error: 'Message cannot exceed 500 characters.' },
        { status: 400 }
      );
    }

    const entryData = {
      name: session.user.name || 'Anonymous',
      email: userEmail,
      image: session.user.image || '',
      message,
    };

    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      const newEntry = await GuestbookEntry.create(entryData);
      return NextResponse.json({ success: true, entry: toPublic(newEntry.toObject(), userEmail) }, { status: 201 });
    }

    const fallbackEntry: FallbackEntry = {
      _id: `mem-${Date.now()}`,
      ...entryData,
      createdAt: new Date().toISOString(),
    };
    memoryEntries.unshift(fallbackEntry);

    return NextResponse.json({ success: true, entry: toPublic(fallbackEntry, userEmail) }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to submit message.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    const userEmail = session?.user?.email;

    if (!userEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing entry ID' }, { status: 400 });
    }

    if (process.env.MONGODB_URI) {
      await connectToDatabase();
      const entry = await GuestbookEntry.findById(id);

      if (!entry) {
        return NextResponse.json({ error: 'Entry not found' }, { status: 404 });
      }

      if (entry.email.toLowerCase() !== userEmail.toLowerCase()) {
        return NextResponse.json(
          { error: 'You are only allowed to delete your own messages.' },
          { status: 403 }
        );
      }

      await GuestbookEntry.findByIdAndDelete(id);
      return NextResponse.json({ success: true });
    }

    const normalizedEmail = userEmail.toLowerCase();
    memoryEntries = memoryEntries.filter(
      (e) => !(e._id === id && e.email.toLowerCase() === normalizedEmail)
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete entry.' }, { status: 500 });
  }
}
