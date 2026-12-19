import { NextResponse } from 'next/server';
import { fetchNowPlaying } from '../../../src/lib/spotify';

export const dynamic = 'force-dynamic';

export async function GET() {
  const track = await fetchNowPlaying().catch(() => null);
  return NextResponse.json({ track });
}
