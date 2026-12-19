'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Mail, Music2 } from 'lucide-react';
import { isBarePage } from './Shell';
import SocialIcon from './SocialIcon';
import { PROFILE } from '../lib/profile';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../lib/constants';
import type { Track } from '../lib/spotify';

const COLUMNS = [
  {
    title: 'Work',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Projects', href: '/projects' },
      { label: 'Experience', href: '/experience' },
      { label: 'Skills', href: '/skills' },
      { label: 'Hire me', href: '/hire' },
    ],
  },
  {
    title: 'Read',
    links: [
      { label: 'Blog', href: '/blogs' },
      { label: 'Publications', href: '/publications' },
      { label: 'Speaking', href: '/speaking' },
      { label: 'Media kit', href: '/media' },
      { label: 'Who is Sayan?', href: '/who-is-sayan-ghosh' },
    ],
  },
  {
    title: 'More',
    links: [
      { label: 'Guestbook', href: '/guestbook' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Yearly recap', href: '/yearly-recap' },
      { label: 'Retrospective', href: '/retrospective' },
    ],
  },
];

/** Spotify's own player. It lives in the layout, so music carries on between pages. */
function Player() {
  const [track, setTrack] = useState<Track | null>(null);

  useEffect(() => {
    fetch('/api/now-playing')
      .then((res) => res.json())
      .then((data) => setTrack(data.track))
      .catch(() => {});
  }, []);

  return (
    <div className="mt-10">
      <p className="kicker mb-3 flex items-center gap-2">
        <Music2 aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
        Music to code to
      </p>
      {track && (
        <a href={track.url} target="_blank" rel="noopener noreferrer" className="mb-2 block truncate text-sm text-muted hover:text-ink">
          Last played: <span className="font-semibold text-ink">{track.title}</span> · {track.artist}
        </a>
      )}
      <iframe
        title="Spotify playlist player"
        src={`https://open.spotify.com/embed/playlist/${PROFILE.spotifyPlaylist}?utm_source=generator&theme=0`}
        height={152}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block w-full rounded-xl border-0 bg-card"
      />
    </div>
  );
}

/** The time where replies come from. */
function LocalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time && `${time} IST in Kalyani`}</span>;
}

export default function Footer() {
  if (isBarePage(usePathname())) return null;

  return (
    <footer className="relative z-[45] bg-outer">
      <div className="mx-auto max-w-3xl px-4 pb-8 pt-14 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="dot font-display text-4xl leading-none text-ink sm:text-5xl">Let&apos;s build something</h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">Have a product, an API or an AI tool in mind? Send me a note.</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-solid">
              <Mail aria-hidden="true" className="h-4 w-4" /> Email me
            </a>
            <Link href="/hire" className="btn group">
              Hire me
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <Player />

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 sm:grid-cols-5">
          <div className="col-span-2">
            <Link href="/about" className="flex w-fit items-center gap-3">
              <img src="/assets/profile-avatar.webp" alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-xl border border-line object-cover object-[center_15%]" />
              <span>
                <span className="block font-semibold text-ink">{PROFILE.name}</span>
                <span className="block text-xs text-muted">{PROFILE.role}</span>
              </span>
            </Link>
            <ul className="mt-4 flex flex-wrap gap-1">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={link.ariaLabel}
                    title={link.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted transition hover:border-muted/60 hover:bg-hover hover:text-ink"
                  >
                    <SocialIcon id={link.id} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="kicker mb-3">{column.title}</p>
              <ul className="space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-block py-1 text-sm text-muted transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}. Built with Next.js and Tailwind CSS.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <LocalTime />
            <a href={PROFILE.previousPortfolio} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Previous portfolio</a>
            {PROFILE.supportUrl && (
              <a href={PROFILE.supportUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">❤ Support me</a>
            )}
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group inline-flex items-center gap-1 hover:text-ink">
              Top <ArrowUp aria-hidden="true" className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
