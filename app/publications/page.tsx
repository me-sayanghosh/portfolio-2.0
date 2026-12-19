import type { Metadata } from 'next';
import Link from 'next/link';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell, { SectionHeading } from '../../src/components/PageShell';
import { blogsData } from '../../src/features/blogs/data/blogsData';
import { projectsData } from '../../src/features/projects/data/projectsData';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'Articles and open-source documentation I have written.';

export const metadata: Metadata = createPageMetadata({ title: 'Publications', description, path: '/publications' });

export default function PublicationsRoute() {
  const documented = projectsData.filter((p) => p.github);

  return (
    <PageShell crumb="Publications" title="Publications" description={description}>
      <PageJsonLd path="/publications" name="Publications" description={description} />
      <SectionHeading>Articles</SectionHeading>
      <ul className="divide-y divide-white/10 mb-10">
        {blogsData.map((blog) => (
          <li key={blog.id} className="py-3">
            <Link href={`/blogs/${blog.id}`} className="inline-block py-1 text-sm font-semibold text-white hover:underline underline-offset-4">{blog.title}</Link>
            <p className="text-xs text-gray-400 mt-1">{blog.date} · {blog.readTime}</p>
          </li>
        ))}
      </ul>
      <SectionHeading>Project documentation</SectionHeading>
      <ul className="divide-y divide-white/10">
        {documented.map((project) => (
          <li key={project.id} className="py-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:underline underline-offset-4">{project.title} on GitHub</a>
            <p className="text-xs text-gray-400 mt-1">{project.subtitle}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
