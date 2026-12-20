'use client';

import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '../../../lib/constants';

export default function ConnectSection() {
  return (
    <section className="pb-2 pt-8">
      <h2 className="dot font-display text-[2.5rem] leading-none text-ink">Connect</h2>
      <ul data-chips className="mt-4 flex flex-wrap gap-2.5">
        {SOCIAL_LINKS.map((link) => (
          <li key={link.id}>
            <a href={link.href} target={link.id === 'email' ? undefined : '_blank'} rel={link.id === 'email' ? undefined : 'noopener noreferrer'} className="group inline-flex items-center gap-1 rounded-full bg-hover px-3 py-1.5 text-sm font-medium text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-panel">
              {link.shortLabel}
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
