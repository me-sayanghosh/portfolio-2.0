'use client';

import { useEffect, useState } from 'react';

/** True once the page has moved off the top; the frame and the nav change shape with it. */
export function useScrolled(pathname: string) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 24);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [pathname]);
  return scrolled;
}
