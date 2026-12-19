import Link from 'next/link';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';
import { blogsData, type BlogItem } from '../data/blogsData';

interface BlogFeedListProps {
  items: BlogItem[];
  headingLevel?: 'h2' | 'h3';
  delayStepIndex?: number;
  className?: string;
}

export default function BlogFeedList({
  items,
  headingLevel = 'h2',
  delayStepIndex = 2,
  className = 'mb-14 sm:mb-16',
}: BlogFeedListProps) {
  const Heading = headingLevel;

  return (
    <div className={`divide-y divide-white/10 border-t border-b border-white/10 ${className}`}>
      {items.map((blog, index) => (
        <BlurFade key={blog.id} delay={BLUR_FADE_DELAY * delayStepIndex + index * 0.04}>
          <Link
            href={`/blogs/${blog.id}`}
            className="block py-3.5 sm:py-4 px-2 sm:px-3 hover:bg-white/[0.03] active:bg-white/[0.06] transition-colors cursor-pointer group select-none rounded-md"
          >
            <Heading className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 group-active:text-amber-400 transition-colors tracking-tight leading-snug">
              {blog.title}
              {blog.id === blogsData[0].id && (
                <span className="ml-2 px-2 py-0.5 rounded-full border border-amber-500/40 text-[10px] font-semibold text-amber-500 align-middle">Latest</span>
              )}
            </Heading>
            <p className="text-xs sm:text-sm text-gray-400 font-sans mt-1 line-clamp-1 sm:line-clamp-2 leading-relaxed">
              {blog.excerpt}
            </p>
          </Link>
        </BlurFade>
      ))}
    </div>
  );
}
