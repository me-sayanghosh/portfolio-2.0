import { NextResponse } from 'next/server';
import { fetchOssRepos } from '../../../../src/lib/github';

export const revalidate = 3600;

export async function GET() {
  try {
    return NextResponse.json({ repos: await fetchOssRepos() });
  } catch {
    return NextResponse.json({ repos: [] }, { status: 502 });
  }
}
