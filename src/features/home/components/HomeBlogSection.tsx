'use client';

import { blogsData } from '../../blogs/data/blogsData';
import BlogFeedList from '../../blogs/components/BlogFeedList';
import BlurFade, { BLUR_FADE_DELAY } from '../../../components/ui/blur-fade';
import { ViewAllLink } from '../../../components/ui/view-all-link';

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
        <ViewAllLink href="/blogs" label="View All Blogs" className="mt-5 sm:mt-6" />
      </BlurFade>
    </section>
  );
}
