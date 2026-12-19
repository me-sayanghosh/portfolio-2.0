'use client';

import Link from 'next/link';
import { blogsData } from '../../blogs/data/blogsData';
import Section from '../../../components/ui/section';
import { ViewAllLink } from '../../../components/ui/view-all-link';

export default function HomeBlogSection() {
  return (
    <Section title="Blog">
      <ul className="space-y-4">
        {blogsData.slice(0, 3).map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`} className="tile group flex flex-col gap-4 p-2 sm:flex-row sm:items-center">
              <span className="aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-hover sm:aspect-auto sm:h-[92px] sm:w-[146px]">
                <img src={blog.coverImage} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              </span>
              <span className="min-w-0 px-1 pb-1 sm:p-0 sm:pr-2">
                <h3 className="line-clamp-2 font-display text-xl leading-snug text-ink sm:line-clamp-1">{blog.title}</h3>
                <span className="line-clamp-1 text-sm text-muted">{blog.excerpt}</span>
                <span className="mt-1.5 block font-mono text-[11px] text-muted">{blog.date} · {blog.readTime}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ViewAllLink href="/blogs" label="Read the Blog" />
    </Section>
  );
}
