'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** What rises into place as it is scrolled to. Outermost match wins. */
const REVEAL = 'h2, li, .tile, [data-reveal]';

/**
 * Micro-interactions shared by every page, so no section has to wire its own:
 * scroll reveals, buttons that lean towards the pointer and a spark on click.
 */
export default function Interactions() {
  const pathname = usePathname();

  // Only what starts below the window is hidden, so the first screen never waits for JavaScript
  useEffect(() => {
    const content = document.getElementById('content');
    if (!content || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const show = new IntersectionObserver((entries) => {
      entries
        .filter((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)
        .forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          show.unobserve(el);
          el.style.setProperty('--rv-delay', `${Math.min(i, 6) * 60}ms`);
          el.classList.add('rv-in');
          // Leave no trace behind, so hover effects keep their own transitions
          setTimeout(() => el.classList.remove('rv', 'rv-in'), 1100);
        });
    });
    const seen = new WeakSet<Element>();
    const collect = () => {
      content.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.closest('.hero-type') || el.parentElement?.closest(REVEAL)) return;
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('rv');
        show.observe(el);
      });
    };
    collect();
    const added = new MutationObserver(collect);
    added.observe(content, { childList: true, subtree: true });
    return () => {
      show.disconnect();
      added.disconnect();
      content.querySelectorAll('.rv').forEach((el) => el.classList.remove('rv', 'rv-in'));
    };
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) magnet.style.translate = '';
      magnet = null;
    };
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as Element).closest?.<HTMLElement>('.btn, [data-magnet]') ?? null;
      if (el !== magnet) release();
      if (!el) return;
      magnet = el;
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      el.style.translate = `${x * 8}px ${y * 6}px`;
    };
    const spark = (e: MouseEvent) => {
      if (!e.clientX || !(e.target as Element).closest?.('.btn, [data-magnet], [data-spark]')) return;
      const burst = document.createElement('span');
      burst.className = 'spark';
      burst.setAttribute('aria-hidden', 'true');
      burst.style.left = `${e.clientX}px`;
      burst.style.top = `${e.clientY}px`;
      for (let i = 0; i < 8; i++) {
        const ray = document.createElement('i');
        ray.style.rotate = `${i * 45}deg`;
        burst.appendChild(ray);
      }
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 500);
    };

    document.addEventListener('pointermove', lean, { passive: true });
    document.addEventListener('click', spark);
    return () => {
      release();
      document.removeEventListener('pointermove', lean);
      document.removeEventListener('click', spark);
    };
  }, []);

  // How far down the page you are; driven by CSS alone where the browser supports it
  return <div aria-hidden="true" className="scroll-progress" />;
}
