import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogDetailPage } from '../../../src/features/blogs';
import { blogsData } from '../../../src/features/blogs/data/blogsData';
import { buildBlogPostingSchema, buildBreadcrumbSchema, createGraphJsonLd } from '../../../src/lib/jsonLd';
import { createPageMetadata } from '../../../src/lib/metadata';

export async function generateStaticParams() {
  return blogsData.map((blog) => ({
    id: blog.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const blog = blogsData.find((b) => b.id === id);

  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  const parsedDate = new Date(blog.date);
  const isoPublished = isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();

  return createPageMetadata({
    title: blog.title,
    twitterTitle: blog.title,
    description: blog.excerpt,
    path: `/blogs/${blog.id}`,
    ogType: 'article',
    keywords: [...blog.tags, 'Sayan Ghosh', 'Engineering Blog', 'Software Architecture', 'Web Development'],
    publishedTime: isoPublished,
    authors: [blog.author.name],
    image: {
      url: `/blogs/${blog.id}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: blog.title,
      type: 'image/png',
    },
  });
}

export default async function BlogDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = blogsData.find((b) => b.id === id);

  if (!blog) {
    notFound();
  }

  const blogPosting = buildBlogPostingSchema(blog);
  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blogs', url: '/blogs' },
    { name: blog.title, url: `/blogs/${blog.id}` },
  ]);
  const jsonLd = createGraphJsonLd(blogPosting, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogDetailPage blogId={id} />
    </>
  );
}
