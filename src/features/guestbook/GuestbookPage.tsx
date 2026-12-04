'use client';

import { motion } from 'framer-motion';
import GuestbookSection from './components/GuestbookSection';
import { ConnectSection } from '../contact';
import Breadcrumb from '../../components/ui/Breadcrumb';

export default function GuestbookPage() {
  return (
    <motion.div
      key="guestbook-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="pt-3 sm:pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6"
    >
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Guestbook' }]} />

      <div className="mb-6 sm:mb-8">
        <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight mb-2 sm:mb-2.5">
          Guestbook<span className="text-amber-500">.</span>
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-zinc-600 dark:text-gray-400 max-w-2xl leading-relaxed font-sans">
          You have scrolled enough. Leave a note so I know you were here.
        </p>
      </div>

      <GuestbookSection />
      <ConnectSection />
    </motion.div>
  );
}
