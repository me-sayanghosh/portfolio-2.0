'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { ArrowUpRight, Copy, CornerDownLeft, FileText, Monitor, Search, SunMoon } from 'lucide-react';
import { useModal } from '../lib/useModal';
import { projectsData } from '../features/projects/data/projectsData';
import { blogsData } from '../features/blogs/data/blogsData';
import { CONTACT_EMAIL, RESUME_URL, SOCIAL_LINKS } from '../lib/constants';

interface Command {
  group: string;
  label: string;
  icon: typeof Search;
  run: () => void;
}

const PAGES = [
  ['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Experience', '/experience'], ['Skills', '/skills'],
  ['Blog', '/blogs'], ['Guestbook', '/guestbook'], ['Gallery', '/gallery'], ['Publications', '/publications'],
  ['Speaking', '/speaking'], ['Media kit', '/media'], ['Hire me', '/hire'], ['Yearly recap', '/yearly-recap'],
  ['Retrospective', '/retrospective'], ['Who is Sayan?', '/who-is-sayan-ghosh'],
];

/** Anything can open the menu by dispatching this. */
export const openCommandMenu = () => window.dispatchEvent(new Event('command-menu'));

/** Jump to any page, project or post from the keyboard (⌘K / Ctrl K). */
export default function CommandMenu() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const list = useRef<HTMLUListElement>(null);
  const close = () => setOpen(false);
  useModal(open, close);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('command-menu', show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('command-menu', show);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActive(0);
    setCopied(false);
  }, [open]);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      setOpen(false);
      router.push(href);
    };
    const visit = (href: string) => () => {
      setOpen(false);
      window.open(href, '_blank', 'noopener');
    };
    return [
      ...PAGES.map(([label, href]) => ({ group: 'Pages', label, icon: ArrowUpRight, run: go(href) })),
      {
        group: 'Actions',
        label: 'Copy email address',
        icon: Copy,
        run: () => void navigator.clipboard.writeText(CONTACT_EMAIL).then(() => setCopied(true)),
      },
      { group: 'Actions', label: 'Switch theme', icon: SunMoon, run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark') },
      { group: 'Actions', label: 'Open resume', icon: FileText, run: visit(RESUME_URL) },
      ...SOCIAL_LINKS.filter((s) => s.id !== 'email').map((s) => ({ group: 'Elsewhere', label: s.label, icon: ArrowUpRight, run: visit(s.href) })),
      ...projectsData.map((p) => ({ group: 'Projects', label: p.title, icon: Monitor, run: go(`/projects/${p.id}`) })),
      ...blogsData.map((b) => ({ group: 'Posts', label: b.title, icon: FileText, run: go(`/blogs/${b.id}`) })),
    ];
  }, [router, resolvedTheme, setTheme]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = commands.filter((c) => words.every((w) => `${c.group} ${c.label}`.toLowerCase().includes(w)));

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active, query]);

  if (!open) return null;

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + found.length) % Math.max(1, found.length));
    }
    if (e.key === 'Enter') found[active]?.run();
    // The input is the only stop, so focus stays inside the menu
    if (e.key === 'Tab') e.preventDefault();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label="Command menu" onClick={(e) => e.stopPropagation()} className="command-in w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-outer shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-label="Search pages, projects and posts"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Where to?"
            className="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-muted">esc</kbd>
        </div>
        <ul id="command-list" role="listbox" ref={list} data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
          {found.map((command, i) => (
            <li key={`${command.group}-${command.label}`} role="presentation">
              {command.group !== found[i - 1]?.group && <p className="kicker px-2 pb-1 pt-3 first:pt-1">{command.group}</p>}
              <button
                type="button"
                role="option"
                aria-selected={i === active}
                onPointerMove={() => setActive(i)}
                onClick={command.run}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm ${i === active ? 'bg-hover text-ink' : 'text-muted'}`}
              >
                <command.icon aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">{copied && command.label === 'Copy email address' ? 'Copied to clipboard' : command.label}</span>
                {i === active && <CornerDownLeft aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />}
              </button>
            </li>
          ))}
          {found.length === 0 && <li className="px-2 py-6 text-center text-sm text-muted">Nothing matches “{query}”.</li>}
        </ul>
      </div>
    </div>
  );
}
