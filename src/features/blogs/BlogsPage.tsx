'use client';

import { motion } from 'framer-motion';
import { blogsData } from './data/blogsData';
import { ContactAndSignature } from '../contact';
import BlurFade, { BLUR_FADE_DELAY } from '../../components/ui/blur-fade';
import Breadcrumb from '../../components/ui/Breadcrumb';
import BlogFeedList from './components/BlogFeedList';

export default function BlogsPage() {
  return (
    <motion.div
      key="blogs-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="pt-3 sm:pt-24 pb-16 sm:pb-24 max-w-4xl mx-auto px-4 sm:px-6"
    >
      <BlurFade delay={BLUR_FADE_DELAY * 1}>
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Blogs' }]} />

        <div className="mb-6 sm:mb-8">
          <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 sm:mb-2.5">
            Blogs<span className="text-amber-500">.</span>
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-400 max-w-2xl leading-relaxed font-sans">
            Technical articles, architecture notes, and engineering lessons on Python, AI workflows, and web systems.
          </p>
        </div>
      </BlurFade>

      <BlogFeedList items={blogsData} headingLevel="h2" delayStepIndex={2} />

      <BlurFade delay={BLUR_FADE_DELAY * 3}>
        <ContactAndSignature />
      </BlurFade>
    </motion.div>
  );
}
