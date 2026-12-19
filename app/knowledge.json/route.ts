import { NextResponse } from 'next/server';
import { profileData } from '../../src/lib/profileExport';

export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json(profileData());
}
