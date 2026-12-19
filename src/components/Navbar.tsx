'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { flushSync } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Briefcase, CircleUser, Handshake, House, Menu, Monitor, Moon, Sun, Users, X } from 'lucide-react';
import { isBarePage } from './Shell';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: House },
  { label: 'About', path: '/about', icon: CircleUser },
  { label: 'Projects', path: '/projects', icon: Monitor },
  { label: 'Experience', path: '/experience', icon: Briefcase },
  { label: 'Guestbook', path: '/guestbook', icon: Users },
  { label: 'Blog', path: '/blogs', icon: BookOpen },
  { label: 'Hire me', path: '/hire', icon: Handshake },
];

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

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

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
      <header className={`fixed left-1/2 z-50 hidden w-[min(48rem,calc(100vw-7rem))] -translate-x-1/2 transition-[top] duration-300 md:block ${floating ? 'top-2' : 'top-0'}`}>
        <span aria-hidden="true" className={`ear ear-tr -left-4 top-3 transition-opacity ${floating ? 'opacity-0' : ''}`} />
        <span aria-hidden="true" className={`ear ear-tl -right-4 top-3 transition-opacity ${floating ? 'opacity-0' : ''}`} />
        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHovered(null)}
          className={`flex items-center justify-between border p-2 transition-all duration-300 ${
            floating ? 'rounded-2xl border-line bg-outer/80 shadow-lg backdrop-blur-lg' : 'rounded-b-2xl border-transparent bg-outer'
          }`}
        >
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
                    className={`relative flex h-10 items-center gap-1.5 rounded-xl text-sm transition-colors ${home ? 'w-10 justify-center' : 'px-2 lg:px-3'} ${active || hovered === path ? 'text-ink' : 'text-muted'}`}
                  >
                    {active && !home && <span className="absolute inset-0 rounded-xl bg-hover" />}
                    {hovered === path && !active && (
                      <motion.span layoutId="nav-hover" transition={{ type: 'spring', stiffness: 420, damping: 32 }} className="absolute inset-0 rounded-xl bg-hover/70" />
                    )}
                    <Icon className="relative h-4 w-4" />
                    {!home && <span className="relative whitespace-nowrap">{label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </nav>
      </header>

      <header className="sticky top-0 z-50 px-2.5 pt-2.5 md:hidden">
        <div className="flex items-center justify-between rounded-2xl border border-line bg-outer/85 p-1.5 backdrop-blur-lg">
          <Link href="/" aria-label="Home" className={`flex h-10 w-10 items-center justify-center rounded-xl ${pathname === '/' ? 'bg-hover text-ink' : 'text-muted'}`}>
            <House className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-1">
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
              className="absolute inset-x-2.5 mt-2 rounded-2xl border border-line bg-outer/95 p-2 shadow-xl backdrop-blur-lg"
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
