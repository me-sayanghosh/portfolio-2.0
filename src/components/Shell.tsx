'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Aurora from './Aurora';
import { useScrolled } from '../lib/useScrolled';

/** Pages that draw their own full-screen layout, without the frame. */
export const isBarePage = (pathname: string) => pathname.startsWith('/gallery') || pathname.startsWith('/projects/');

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = isBarePage(pathname);
  const scrolled = useScrolled(pathname);

  useEffect(() => {
    const track = (e: PointerEvent) => {
      const tile = (e.target as Element).closest?.<HTMLElement>('.tile');
      if (!tile) return;
      const box = tile.getBoundingClientRect();
      tile.style.setProperty('--mx', `${e.clientX - box.left}px`);
      tile.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', track, { passive: true });
    return () => document.removeEventListener('pointermove', track);
  }, []);

  if (bare)
    return (
      <main id="content" className="relative min-h-screen">
        <Aurora />
        <div className="relative">{children}</div>
      </main>
    );

  return (
    <>
      {/* Once scrolled, the sides of the frame give way and the page runs edge to edge */}
      <main id="content" className={`relative min-h-screen bg-panel duration-500 md:mt-3 md:rounded-3xl md:pb-16 md:pt-14 md:transition-[margin,border-radius] ${scrolled ? 'md:mx-0 md:rounded-t-none' : 'md:mx-3'}`}>
        <Aurora />
        <div key={pathname} className="page-fade relative">{children}</div>
      </main>
      <div aria-hidden="true" className={`frame hidden transition-opacity duration-500 md:block ${scrolled ? 'opacity-0' : ''}`} />
    </>
  );
}
