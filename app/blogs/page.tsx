import type { Metadata } from 'next';
import { BlogsPage } from '../../src/features/blogs';
import { blogsData } from '../../src/features/blogs/data/blogsData';
import { buildBreadcrumbSchema, buildCollectionSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Engineering Blogs',
  description:
    'Technical articles, architectural breakdowns, AI security analysis, and engineering perspectives written by Sayan Ghosh.',
  path: '/blogs',
});

export default function BlogsRoute() {
  const collection = buildCollectionSchema(
    'Engineering Blogs by Sayan Ghosh',
    'Technical deep-dives, architectural breakdowns, AI code safety analysis, and engineering perspectives.',
    '/blogs',
    blogsData.map((b) => ({
      name: b.title,
      url: `/blogs/${b.id}`,
      description: b.excerpt,
      image: b.coverImage,
    }))
  );

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blogs', url: '/blogs' },
  ]);

  const jsonLd = createGraphJsonLd(collection, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogsPage />
    </>
  );
}
