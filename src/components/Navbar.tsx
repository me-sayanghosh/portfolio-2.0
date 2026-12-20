'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Briefcase, CircleUser, House, Menu, Monitor, Moon, Search, Sun, Users, X } from 'lucide-react';
import { isBarePage } from './Shell';
import { openCommandMenu } from './CommandMenu';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: House },
  { label: 'About', path: '/about', icon: CircleUser },
  { label: 'Projects', path: '/projects', icon: Monitor },
  { label: 'Experience', path: '/experience', icon: Briefcase },
  { label: 'Guestbook', path: '/guestbook', icon: Users },
  { label: 'Blog', path: '/blogs', icon: BookOpen },
];

function SearchButton() {
  return (
    <button type="button" data-spark onClick={openCommandMenu} aria-label="Search (Command K)" title="Search  ⌘K" className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition hover:bg-hover active:scale-90">
      <Search className="h-4 w-4" />
    </button>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = !mounted || resolvedTheme === 'dark';

  const toggle = (e: React.MouseEvent) => {
    const next = isDark ? 'light' : 'dark';
    const root = document.documentElement;
    root.style.setProperty('--tx', `${e.clientX}px`);
    root.style.setProperty('--ty', `${e.clientY}px`);
    const apply = () => {
      root.classList.toggle('dark', next === 'dark');
      flushSync(() => setTheme(next));
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!still && 'startViewTransition' in document) document.startViewTransition(apply);
    else apply();
  };

  const Icon = isDark ? Moon : Sun;
  return (
    <button type="button" onClick={toggle} aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`} className="flex h-10 w-10 items-center justify-center rounded-xl text-ink transition hover:bg-hover active:scale-90">
      <Icon className="h-4 w-4" />
    </button>
  );
}

const MORPH = 'duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  useEffect(() => setOpen(false), [pathname]);

  // A notch hanging from the top edge at the top of the page, a narrower floating pill once scrolled
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const read = () => setScrolled(window.scrollY > 24);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  if (isBarePage(pathname)) return null;

  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <>
      <header className={`fixed left-1/2 z-50 hidden -translate-x-1/2 transition-[width,top] md:block ${MORPH} ${scrolled ? 'top-5 w-[min(40rem,calc(100vw-4rem))]' : 'top-0 w-[min(48rem,calc(100vw-7rem))]'}`}>
        <span aria-hidden="true" className={`ear ear-tr -left-4 top-3 transition-opacity ${scrolled ? 'opacity-0' : 'delay-300'}`} />
        <span aria-hidden="true" className={`ear ear-tl -right-4 top-3 transition-opacity ${scrolled ? 'opacity-0' : 'delay-300'}`} />
        <nav aria-label="Main navigation" onMouseLeave={() => setHovered(null)} className={`flex items-center justify-between border bg-outer p-2 transition-[border-radius,border-color,box-shadow] ${MORPH} ${scrolled ? 'rounded-2xl border-line shadow-xl shadow-black/30' : 'rounded-b-[22px] border-transparent'}`}>
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map(({ label, path, icon: Icon }) => {
              const active = isActive(path);
              const home = path === '/';
              return (
                <li key={path}>
                  <Link
                    href={path}
                    aria-label={label}
                    aria-current={active ? 'page' : undefined}
                    onMouseEnter={() => setHovered(path)}
                    onFocus={() => setHovered(path)}
                    className={`relative flex h-10 items-center rounded-xl text-sm transition-colors ${home ? 'w-10 justify-center' : 'px-2 lg:px-3'} ${active || hovered === path ? 'text-ink' : 'text-muted'}`}
                  >
                    {active && !home && <motion.span layoutId="nav-active" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-xl bg-hover" />}
                    {hovered === path && !active && (
                      <motion.span layoutId="nav-hover" transition={{ type: 'spring', stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-xl bg-hover/70" />
                    )}
                    <Icon className="relative h-4 w-4" />
                    {!home && <span className="relative ml-1.5 whitespace-nowrap">{label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center">
            <SearchButton />
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <header className={`sticky top-0 z-50 h-14 transition-colors md:hidden ${scrolled ? 'bg-transparent' : 'bg-panel'}`}>
        <div className={`mx-auto flex items-center justify-between border bg-outer px-1.5 transition-[width,translate,transform,padding,border-radius] ${MORPH} ${scrolled ? 'translate-y-2 w-48 rounded-2xl border-line py-1 shadow-xl shadow-black/30' : 'translate-y-0 w-[calc(100%-3rem)] rounded-b-[22px] border-transparent py-1.5'}`}>
          <Link href="/" aria-label="Home" className={`flex h-10 w-10 items-center justify-center rounded-xl ${pathname === '/' ? 'bg-hover text-ink' : 'text-muted'}`}>
            <House className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-1">
            <SearchButton />
            <ThemeToggle />
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="flex h-10 w-10 items-center justify-center rounded-xl text-ink active:scale-90">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-2.5 mt-2 rounded-2xl border border-line bg-outer p-2 shadow-xl"
            >
              {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
                <li key={path}>
                  <Link href={path} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium ${isActive(path) ? 'bg-hover text-ink' : 'text-muted'}`}>
                    <Icon className="h-[18px] w-[18px]" />
                    {label}
                  </Link>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
