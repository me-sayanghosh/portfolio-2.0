import { NextResponse } from 'next/server';
import { blogsData } from '../../src/features/blogs/data/blogsData';
import { BASE_URL, personEntity } from '../../src/lib/jsonLd';

export const dynamic = 'force-static';
export const revalidate = 86400;

function getImageMimeType(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  return 'image/webp';
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const rssItems = blogsData
    .map((blog) => {
      const pubDate = new Date(blog.date).toUTCString();
      const blogUrl = `${BASE_URL}/blogs/${blog.id}`;
      const imageUrl = blog.coverImage.startsWith('http')
        ? blog.coverImage
        : `${BASE_URL}${blog.coverImage}`;

      return `    <item>
      <title><![CDATA[${blog.title}]]></title>
      <link>${blogUrl}</link>
      <guid isPermaLink="true">${blogUrl}</guid>
      <description><![CDATA[${blog.excerpt}]]></description>
      <pubDate>${pubDate}</pubDate>
      <author>${escapeXml(personEntity.email)} (${escapeXml(blog.author.name)})</author>
      ${blog.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('\n      ')}
      <enclosure url="${imageUrl}" length="0" type="${getImageMimeType(blog.coverImage)}" />
    </item>`;
    })
    .join('\n');

  const latestDate = blogsData[0]?.date ? new Date(blogsData[0].date).toUTCString() : new Date().toUTCString();

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Sayan Ghosh — Engineering Blogs &amp; Perspectives</title>
    <link>${BASE_URL}/blogs</link>
    <description>Technical articles and engineering notes on Python, AI workflows, and web systems by Sayan Ghosh.</description>
    <language>en-us</language>
    <lastBuildDate>${latestDate}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${rssItems}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=18000, stale-while-revalidate=86400',
    },
  });
}
