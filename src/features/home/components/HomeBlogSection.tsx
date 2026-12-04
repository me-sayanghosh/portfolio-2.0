'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { blogsData } from '../../blogs/data/blogsData';
import BlogFeedList from '../../blogs/components/BlogFeedList';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';

export default function HomeBlogSection() {
  return (
    <section className="py-6 max-w-4xl mx-auto px-4 sm:px-6">
      <BlurFade delay={BLUR_FADE_DELAY * 12}>
        <h2 className="font-bricolage text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
          Blogs <span className="text-amber-500">.</span>
        </h2>
      </BlurFade>

      <BlogFeedList
        items={blogsData.slice(0, 5)}
        headingLevel="h3"
        delayStepIndex={13}
        className="mb-6"
      />

      <BlurFade delay={BLUR_FADE_DELAY * 14}>
        <div className="flex justify-center mt-5 sm:mt-6">
          <Link
            href="/blogs"
            className="keep-dark px-6 py-2.5 rounded-full border border-black/10 dark:border-white/20 bg-neutral-900 dark:bg-[#161616] hover:bg-neutral-800 active:scale-95 text-white font-medium text-xs sm:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-2 group"
          >
            <span className="text-white">View All Blogs</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </BlurFade>
    </section>
  );
}
