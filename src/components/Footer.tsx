'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { isBarePage } from './Shell';
import SocialIcon from './SocialIcon';
import { PROFILE } from '../lib/profile';
import { SOCIAL_LINKS } from '../lib/constants';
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

function SpotifyLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-[#1DB954]">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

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
    <section aria-label="Music player" className="rounded-2xl border border-hair bg-card p-3">
      <div className="mb-3 flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-hover">
          {track?.art ? (
            <img src={track.art} alt="" width={44} height={44} className="h-full w-full object-cover" />
          ) : (
            <SpotifyLogo />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="kicker flex items-center gap-2">
            {track ? 'Playing now' : 'Music to code to'}
            {track && (
              <span aria-hidden="true" className="equalizer">
                <i />
                <i />
                <i />
              </span>
            )}
          </p>
          {track ? (
            <a href={track.url} target="_blank" rel="noopener noreferrer" className="block truncate text-sm text-muted hover:text-ink">
              <span className="font-semibold text-ink">{track.title}</span> · {track.artist}
            </a>
          ) : (
            <p className="truncate text-sm text-muted">Keeps playing as you browse.</p>
          )}
        </div>
        <a
          href={`https://open.spotify.com/playlist/${PROFILE.spotifyPlaylist}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open the playlist in Spotify"
          title="Open in Spotify"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-hover text-muted transition hover:text-ink"
        >
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
      <iframe
        title="Spotify playlist player"
        src={`https://open.spotify.com/embed/playlist/${PROFILE.spotifyPlaylist}?utm_source=generator&theme=0`}
        height={80}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block w-full rounded-xl border-0"
      />
    </section>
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
      <div className="mx-auto max-w-3xl px-4 pb-6 pt-8 sm:px-6">
        <Player />

        <div className="border-t border-hair mt-8 grid grid-cols-2 gap-x-4 gap-y-7 pt-8 min-[360px]:grid-cols-3 sm:grid-cols-5 sm:gap-x-6">
          <div className="col-span-2 min-[360px]:col-span-3 sm:col-span-2">
            <Link href="/about" className="flex w-fit items-center gap-3">
              <img src="/assets/profile-avatar.webp" alt="" width={44} height={44} loading="lazy" className="h-11 w-11 rounded-xl object-cover object-[center_15%]" />
              <span>
                <span className="block font-semibold text-ink">{PROFILE.name}</span>
                <span className="block text-xs text-muted">{PROFILE.role}</span>
              </span>
            </Link>
            <ul data-chips className="mt-4 flex flex-wrap gap-1">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={link.ariaLabel}
                    title={link.label}
                    className="touch flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-hover hover:text-ink"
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
                    <Link href={link.href} className="link-draw inline-block py-0.5 [@media(pointer:coarse)]:py-2.5 text-sm text-muted hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-hair mt-8 flex flex-col gap-3 pt-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}. Built with Coffee.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <LocalTime />
            <a href={PROFILE.previousPortfolio} target="_blank" rel="noopener noreferrer" className="touch py-1 hover:text-ink">Previous portfolio</a>
            {PROFILE.supportUrl && (
              <a href={PROFILE.supportUrl} target="_blank" rel="noopener noreferrer" className="py-1 hover:text-ink">❤ Support me</a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
