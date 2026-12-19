import Link from 'next/link';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';
import { blogsData, type BlogItem } from '../data/blogsData';

interface BlogFeedListProps {
  items: BlogItem[];
  headingLevel?: 'h2' | 'h3';
  delayStepIndex?: number;
  className?: string;
}

export default function BlogFeedList({ items, headingLevel = 'h2', delayStepIndex = 2, className = 'mb-10' }: BlogFeedListProps) {
  const Heading = headingLevel;

  return (
    <div className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {items.map((blog, index) => {
        const lead = blog.id === blogsData[0].id && index === 0;
        return (
          <div key={blog.id} className={lead ? 'sm:col-span-2' : ''}>
          <BlurFade delay={BLUR_FADE_DELAY * delayStepIndex + index * 0.04}>
            <Link href={`/blogs/${blog.id}`} className={`tile group flex h-full flex-col gap-3 p-2 ${lead ? 'sm:flex-row sm:items-center sm:gap-5' : ''}`}>
              <span className={`block aspect-video shrink-0 overflow-hidden rounded-lg bg-hover ${lead ? 'sm:w-1/2' : ''}`}>
                <img src={blog.coverImage} alt="" loading={index < 3 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col px-1 pb-1">
                {lead && <span className="kicker mb-2 text-accent">Latest</span>}
                <Heading className={`font-display leading-tight text-ink ${lead ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{blog.title}</Heading>
                <span className={`mt-1.5 text-sm leading-relaxed text-muted ${lead ? 'line-clamp-3' : 'line-clamp-2'}`}>{blog.excerpt}</span>
                <span className="mt-auto pt-2 font-mono text-xs text-muted">{blog.date} · {blog.readTime}</span>
              </span>
            </Link>
          </BlurFade>
          </div>
        );
      })}
    </div>
  );
}
