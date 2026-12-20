'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Aurora from './Aurora';

/** Pages that draw their own full-screen layout, without the frame. */
export const isBarePage = (pathname: string) => pathname.startsWith('/gallery') || pathname.startsWith('/projects/');

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const bare = isBarePage(pathname);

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
      <main id="content" className="relative min-h-screen bg-panel md:m-3 md:mb-0 md:rounded-3xl md:pb-16 md:pt-14">
        <Aurora />
        <div key={pathname} className="page-fade relative">{children}</div>
      </main>
      <div aria-hidden="true" className="frame hidden md:block" />
    </>
  );
}
