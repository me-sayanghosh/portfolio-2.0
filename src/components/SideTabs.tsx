'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import SocialIcon from './SocialIcon';
import { isBarePage } from './Shell';
import { SOCIAL_LINKS } from '../lib/constants';

interface Mark {
  label: string;
  top: number;
}

/** A ruler of the page's sections: shows where you are and jumps on click. */
function ScrollRuler({ pathname }: { pathname: string }) {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const content = document.getElementById('content');
    if (!content) return;
    let list: Mark[] = [];
    const spy = () => {
      const line = window.scrollY + window.innerHeight * 0.4;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setCurrent(atEnd ? list.length - 1 : Math.max(0, list.filter((m) => m.top <= line).length - 1));
    };
    const measure = () => {
      const headings = [...content.querySelectorAll<HTMLElement>('h2')];
      list = [
        { label: 'Top', top: 0 },
        ...headings.map((h) => ({ label: h.textContent?.trim() ?? '', top: h.getBoundingClientRect().top + window.scrollY })),
      ];
      setMarks(list);
      spy();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    window.addEventListener('scroll', spy, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', spy);
    };
  }, [pathname]);

  if (marks.length < 3 || marks.length > 14) return null;

  const jump = (top: number) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, top - 96), behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <nav aria-label="Page sections" className="fixed right-0 top-1/2 z-50 hidden -translate-y-1/2 rounded-l-2xl bg-outer py-3 pl-3 pr-3 lg:block">
      <span aria-hidden="true" className="ear ear-br -top-4 right-3" />
      <span aria-hidden="true" className="ear ear-tr -bottom-4 right-3" />
      <ul>
        {marks.map((mark, i) => (
          <li key={`${mark.label}-${i}`} className="group relative">
            <button type="button" onClick={() => jump(mark.top)} aria-label={mark.label} aria-current={i === current ? 'true' : undefined} className="flex w-8 flex-col items-end gap-[5px] py-1">
              <span className={`h-[2px] rounded-full transition-all duration-300 group-hover:w-8 ${i === current ? 'w-7 bg-accent' : 'w-4 bg-muted/45'}`} />
              <span aria-hidden="true" className="h-px w-2 bg-muted/25" />
              <span aria-hidden="true" className="h-px w-2 bg-muted/25" />
            </button>
            <span className="pointer-events-none absolute right-full top-0 mr-5 -translate-y-1 translate-x-1 whitespace-nowrap rounded-md border border-line bg-outer px-2 py-1 text-xs text-ink opacity-0 shadow-lg transition group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100">
              {mark.label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function SideTabs() {
  const pathname = usePathname();
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.intersectionRatio > 0.25), { threshold: [0, 0.25, 0.5] });
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  if (isBarePage(pathname)) return null;

  // The tabs leave once the footer, which repeats these links, is on screen.
  return (
    <div className={`transition-opacity duration-300 ${atFooter ? 'invisible opacity-0' : ''}`}>
      <nav aria-label="Social profiles" className="fixed left-0 top-1/2 z-50 hidden -translate-y-1/2 rounded-r-2xl bg-outer py-3 pl-4 pr-2 lg:block">
        <span aria-hidden="true" className="ear ear-bl -top-4 left-3" />
        <span aria-hidden="true" className="ear ear-tl -bottom-4 left-3" />
        <ul className="space-y-1">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.id} className="group relative">
              <a
                href={link.href}
                target={link.id === 'email' ? undefined : '_blank'}
                rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={link.ariaLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition duration-200 hover:bg-hover hover:text-ink group-hover:scale-110"
              >
                <SocialIcon id={link.id} className="h-[18px] w-[18px]" />
              </a>
              <span aria-hidden="true" className="pointer-events-none absolute left-full top-1/2 ml-4 -translate-x-1 -translate-y-1/2 whitespace-nowrap rounded-md border border-line bg-outer px-2 py-1 text-xs text-ink opacity-0 shadow-lg transition group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100">
                {link.label}
              </span>
            </li>
          ))}
        </ul>
      </nav>
      <ScrollRuler pathname={pathname} />
    </div>
  );
}
