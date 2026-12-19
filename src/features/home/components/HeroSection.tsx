'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import SocialIcon from '../../../components/SocialIcon';
import NowPlaying from '../../../components/NowPlaying';
import { PROFILE } from '../../../lib/profile';
import { RESUME_URL, SOCIAL_LINKS } from '../../../lib/constants';

const BUILDS = [
  { id: 'droptalk', name: 'DropTalk', color: 'from-fuchsia-600 to-rose-600 dark:from-fuchsia-400 dark:to-rose-400' },
  { id: 'brrrdock', name: 'Brrrdock', color: 'from-teal-700 to-emerald-700 dark:from-teal-300 dark:to-emerald-300' },
  { id: 'multigravity', name: 'MultiGravity', color: 'from-blue-700 to-indigo-700 dark:from-sky-400 dark:to-indigo-400' },
];

function BuildLink({ id, name, color }: (typeof BUILDS)[number]) {
  return (
    <Link href={`/projects/${id}`} className={`bg-gradient-to-r bg-clip-text font-semibold text-transparent underline-offset-4 hover:underline hover:decoration-muted ${color}`}>
      {name}
    </Link>
  );
}

export default function HeroSection() {
  const [zoomed, setZoomed] = useState(false);
  const x = SOCIAL_LINKS.find((link) => link.id === 'x')!;

  useEffect(() => {
    if (!zoomed) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setZoomed(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [zoomed]);

  return (
    <section className="mx-auto max-w-3xl px-4 pb-4 pt-4 sm:px-6 md:pt-14">
      <div className="stagger" style={{ animationDelay: '0ms' }}>
        <div className="keep-dark group relative flex h-40 items-center justify-center overflow-hidden rounded-2xl border border-line bg-black sm:h-[210px]">
          <img src="/assets/Cat.webp" alt="" width={270} height={210} className="absolute right-0 top-0 h-full w-[200px] origin-right object-cover object-right transition duration-700 group-hover:scale-110 sm:w-[270px]" />
          <p className="relative -translate-x-6 font-display text-3xl text-white sm:translate-x-0 sm:text-5xl">Finally found me!!</p>
        </div>
      </div>

      <div className="stagger" style={{ animationDelay: '70ms' }}>
        <div className="mt-8 flex items-center gap-4">
          <button type="button" onClick={() => setZoomed(true)} aria-label="View photo" className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-line transition duration-300 hover:-rotate-6 hover:scale-105">
            <img src="/assets/profile-avatar.webp" alt="Sayan Ghosh" width={64} height={64} className="h-full w-full object-cover object-[center_15%]" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-[2.75rem] leading-none text-ink sm:text-5xl">
              <span className="text-muted">Hey, I&apos;m </span>Sayan <span className="wave text-[0.7em]" aria-hidden="true">👋</span>
            </h1>
            <p className="mt-1.5 font-mono text-xs text-muted sm:text-sm">
              <strong className="text-ink/90">Full-stack developer</strong> building APIs and AI tools
            </p>
          </div>
        </div>
      </div>

      <div className="stagger" style={{ animationDelay: '140ms' }}>
        <div className="mt-5 space-y-1 leading-relaxed text-muted">
          <p>
            I&apos;m an <strong className="font-semibold text-ink">{PROFILE.role}</strong> at {PROFILE.company} I design{' '}
            <strong className="font-semibold text-ink">REST APIs and databases</strong> and build responsive interfaces, from the first sketch to the deploy.
          </p>
          <p>
            Along the way I&apos;ve built <BuildLink {...BUILDS[0]} />, <BuildLink {...BUILDS[1]} /> and <BuildLink {...BUILDS[2]} />. Want the long version?{' '}
            <Link href="/who-is-sayan-ghosh" className="prose-link">Who is Sayan?</Link>
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/hire" className="group inline-flex items-center gap-2 rounded-full bg-hover px-3 py-1 text-xs font-semibold text-ink transition hover:ring-1 hover:ring-accent/50">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.status}
            <span aria-hidden="true" className="transition group-hover:translate-x-0.5">→</span>
          </Link>
          <div className="flex gap-2">
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn group">
              <Download className="h-4 w-4 transition group-hover:translate-y-0.5" /> Resume
            </a>
            <a href={x.href} target="_blank" rel="noopener noreferrer" className="btn btn-solid group">
              <span className="transition group-hover:-rotate-12"><SocialIcon id="x" className="h-4 w-4" /></span> Connect
            </a>
          </div>
        </div>
        <div className="mt-5"><NowPlaying /></div>
      </div>

      <AnimatePresence>
        {zoomed && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo of Sayan Ghosh"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="keep-dark fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.img initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.85 }} src="/assets/profile-avatar.webp" alt="Sayan Ghosh" className="max-h-[75vh] rounded-3xl" />
            <button type="button" autoFocus aria-label="Close photo" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white">
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
