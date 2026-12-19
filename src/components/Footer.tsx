'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';
import { isBarePage } from './Shell';
import { PROFILE } from '../lib/profile';
import type { Track } from '../lib/spotify';

const EXPLORE = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'Blog', href: '/blogs' },
  { label: 'Hire me', href: '/hire' },
];

const MORE = [
  { label: 'Publications', href: '/publications' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Media', href: '/media' },
  { label: 'Who is Sayan?', href: '/who-is-sayan-ghosh' },
  { label: 'Yearly Recap', href: '/yearly-recap' },
  { label: 'Retrospective', href: '/retrospective' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Guestbook', href: '/guestbook' },
];

/** The last played track when Spotify is configured, otherwise who this is. */
function Identity() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    fetch('/api/now-playing')
      .then((res) => res.json())
      .then((data) => setTrack(data.track))
      .catch(() => {});
  }, []);

  const image = track?.art || '/assets/profile-avatar.webp';
  return (
    <a href={track ? track.url : '/about'} target={track ? '_blank' : undefined} rel="noopener noreferrer" className="group flex w-fit items-center gap-4">
      <img src={image} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 rounded-lg object-cover transition duration-300 group-hover:-rotate-6 group-hover:scale-105" />
      <span className="min-w-0">
        <span className="kicker block !tracking-normal">{track ? 'Last played on Spotify' : PROFILE.role}</span>
        <span className="block truncate font-semibold text-ink">{track ? track.title : PROFILE.name}</span>
        <span className="block truncate text-sm text-muted">{track ? track.artist : PROFILE.location}</span>
      </span>
    </a>
  );
}

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="kicker mb-2">{title}</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="group inline-flex items-center py-[5px] text-sm text-ink/80 transition hover:text-ink">
              <span aria-hidden="true" className="h-px w-0 bg-accent transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  if (isBarePage(usePathname())) return null;

  return (
    <footer className="relative z-[45] bg-outer">
      <div className="mx-auto max-w-3xl px-5 pb-8 pt-10 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="space-y-4 md:max-w-xs">
            <Identity />
            <p className="text-sm text-muted">Built with Next.js, Tailwind CSS and Vercel.</p>
            <img src="/assets/signature.webp" alt="Warm regards, Sayan Ghosh" loading="lazy" width={160} height={80} className="h-auto w-28 opacity-70 mix-blend-screen" />
            {PROFILE.supportUrl && (
              <a href={PROFILE.supportUrl} target="_blank" rel="noopener noreferrer" className="block text-xs text-muted hover:text-ink">❤ Support me</a>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-14">
            <LinkColumn title="Explore" links={EXPLORE} />
            <LinkColumn title="More" links={MORE} />
          </div>
        </div>

        <hr className="my-6 border-line" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href={PROFILE.previousPortfolio} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Previous portfolio</a>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group inline-flex items-center gap-1 hover:text-ink">
              Back to top <ArrowUp className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
