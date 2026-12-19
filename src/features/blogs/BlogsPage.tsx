'use client';

import { useState } from 'react';
import { blogsData } from './data/blogsData';
import { ContactAndSignature } from '../contact';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import Breadcrumb from '../../components/ui/Breadcrumb';
import BlogFeedList from './components/BlogFeedList';

const TAGS = [...new Set(blogsData.flatMap((b) => b.tags))];

export default function BlogsPage() {
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? blogsData.filter((b) => b.tags.includes(tag)) : blogsData;

  return (
    <div className="pt-3 sm:pt-24 pb-16 sm:pb-24 max-w-4xl mx-auto px-4 sm:px-6">
      <div>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blogs' }]} />

        <div className="mb-6 sm:mb-8">
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 sm:mb-2.5">
            Blogs<span className="text-amber-500">.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400 max-w-2xl leading-relaxed font-sans">
            Posts about Python, AI workflows and web systems.
          </p>
        </div>
      </div>

      <div role="group" aria-label="Filter posts by tag" className="flex flex-wrap gap-2 mb-5">
        {[null, ...TAGS].map((t) => (
          <button
            key={t ?? 'all'}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`px-3 py-1 rounded-full border text-xs cursor-pointer ${tag === t ? 'border-amber-500 text-white' : 'border-white/15 text-gray-400'}`}
          >
            {t ?? 'All'} {t ? blogsData.filter((b) => b.tags.includes(t)).length : blogsData.length}
          </button>
        ))}
      </div>

      <BlogFeedList key={tag ?? 'all'} items={shown} headingLevel="h2" delayStepIndex={2} />

      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <ContactAndSignature />
      </BlurFade>
    </div>
  );
}
