'use client';

import { usePathname } from 'next/navigation';
import SocialIcon from './SocialIcon';
import { SOCIAL_LINKS } from '../lib/constants';

export default function SocialRail() {
  const pathname = usePathname();
  if (pathname.startsWith('/gallery') || pathname.startsWith('/projects/')) return null;

  return (
    <nav aria-label="Social profiles" className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-4 p-2.5 rounded-2xl border border-white/10 bg-[#181818]">
      {SOCIAL_LINKS.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target={link.id === 'email' ? undefined : '_blank'}
          rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={link.ariaLabel}
          title={link.label}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <SocialIcon id={link.id} className="w-4 h-4" />
        </a>
      ))}
    </nav>
  );
}
