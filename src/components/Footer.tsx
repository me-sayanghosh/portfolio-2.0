'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SocialIcon from './SocialIcon';
import { SOCIAL_LINKS } from '../lib/constants';
import { PROFILE } from '../lib/profile';

const EXPLORE = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'Blogs', href: '/blogs' },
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

function LinkColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-xs font-semibold text-gray-300 mb-3">{title}</p>
      <ul className="space-y-2 text-xs text-gray-400">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:underline underline-offset-4">{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/gallery') || (pathname?.startsWith('/projects/') && pathname !== '/projects')) {
    return null;
  }

  return (
    <footer className="py-12 border-t border-white/10 max-w-4xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <div
          role="heading"
          aria-level={2}
          className="text-5xl sm:text-7xl md:text-8xl font-black text-zinc-200 hover:text-zinc-950 dark:text-[#333845] dark:hover:text-white transition-colors duration-500 tracking-tight select-none"
        >
          Made by Sayan
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-10">
        <LinkColumn title="Explore" links={EXPLORE} />
        <LinkColumn title="More" links={MORE} />
      </div>

      <p className="text-xs text-gray-400 mb-4">
        {PROFILE.supportUrl && (
          <a href={PROFILE.supportUrl} target="_blank" rel="noopener noreferrer" className="mr-3 underline underline-offset-4">
            ❤ Support me
          </a>
        )}
        Built with Next.js, Tailwind CSS and Vercel. Earlier version:{' '}
        <a href={PROFILE.previousPortfolio} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          previous portfolio
        </a>
        .
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-mono space-y-2 sm:space-y-0">
        <span>Copyright © 2026 Sayan Ghosh</span>
        <span className="flex items-center gap-4">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.id} href={link.href} target={link.id === 'email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={link.ariaLabel} className="hover:text-gray-300">
              <SocialIcon id={link.id} className="w-4 h-4" />
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
