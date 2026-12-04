'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Masonry, { type MasonryItemData } from '../../components/ui/Masonry';
import Breadcrumb from '../../components/ui/Breadcrumb';

const GALLERY_ITEMS: MasonryItemData[] = [
  { id: '1', title: 'Tech Meetup', img: '/gallery/gallery-1.webp', height: 480 },
  { id: '2', title: 'Hackfest Highlights', img: '/gallery/gallery-2.webp', height: 480 },
  { id: '3', title: 'Team Showcase', img: '/gallery/gallery-3.webp', height: 520 },
  { id: '4', title: 'Hackathon Presentation', img: '/gallery/gallery-4.webp', height: 520 },
  { id: '5', title: 'Speaker Session', img: '/gallery/gallery-5.webp', height: 520 },
  { id: '6', title: 'Community Keynote', img: '/gallery/gallery-6.webp', height: 270 },
  { id: '7', title: 'Conference Stage', img: '/gallery/gallery-7.webp', height: 270 },
  { id: '8', title: 'Developer Meetup', img: '/gallery/gallery-8.webp', height: 270 },
  { id: '9', title: 'Late Night Build', img: '/gallery/gallery-9.webp', height: 220 },
  { id: '10', title: 'Hackathon Celebration', img: '/gallery/gallery-10.webp', height: 270 },
  { id: '11', title: 'Demo Night', img: '/gallery/gallery-11.webp', height: 270 },
  { id: '12', title: 'AI Systems Talk', img: '/gallery/gallery-12.webp', height: 270 },
  { id: '13', title: 'Code Review Session', img: '/gallery/gallery-13.webp', height: 270 },
  { id: '14', title: 'Tech Workshop', img: '/gallery/gallery-14.webp', height: 480 },
  { id: '15', title: 'Community Event', img: '/gallery/gallery-15.webp', height: 480 },
  { id: '16', title: 'Open Source Milestone', img: '/gallery/gallery-16.webp', height: 480 },
  { id: '17', title: 'Workspace Snapshot', img: '/gallery/gallery-17.webp', height: 540 },
];

export default function GalleryPage() {
  const [selectedItem, setSelectedItem] = useState<MasonryItemData | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <motion.div
      key="gallery-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="pt-6 sm:pt-10 pb-16 max-w-6xl mx-auto px-2.5 sm:px-6"
    >
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]} className="mb-3" />

      <div className="mb-10">
        <h1 className="font-bricolage text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
          Gallery<span className="text-amber-500">.</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed font-sans">
          A visual glimpse into builds, hackathons, late-night coding sessions, and community moments.
        </p>
      </div>

      <div>
        <Masonry
          items={GALLERY_ITEMS}
          onItemClick={(item) => setSelectedItem(item)}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={0.96}
          blurToFocus={true}
        />
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-2xl active:scale-95"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[88vh] rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black/40 flex items-center justify-center"
            >
              <img
                src={selectedItem.img}
                alt={selectedItem.title || 'Gallery view'}
                className="max-h-[85vh] max-w-full w-auto h-auto object-contain rounded-2xl select-none"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
