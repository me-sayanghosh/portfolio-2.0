'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Pages that draw their own full-screen layout, without the frame. */
export const isBarePage = (pathname: string) => pathname.startsWith('/gallery') || pathname.startsWith('/projects/');

export default function Shell({ children }: { children: React.ReactNode }) {
  const bare = isBarePage(usePathname());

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

  if (bare) return <main id="content" className="min-h-screen">{children}</main>;

  return (
    <>
      <main id="content" className="relative min-h-screen bg-panel pb-10 md:m-3 md:mb-0 md:rounded-3xl md:pb-12 md:pt-14">
        <div aria-hidden="true" className="aurora pointer-events-none absolute inset-x-0 bottom-0 h-72 md:rounded-b-3xl" />
        <div className="relative">{children}</div>
      </main>
      <div aria-hidden="true" className="frame hidden md:block" />
    </>
  );
}
