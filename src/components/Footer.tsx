'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/gallery') || (pathname?.startsWith('/projects/') && pathname !== '/projects')) {
    return null;
  }

  return (
    <footer className="py-12 border-t border-white/10 max-w-4xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <div
          role="heading"
          aria-level={2}
          className="text-5xl sm:text-7xl md:text-8xl font-black text-zinc-200 hover:text-zinc-950 dark:text-[#333845] dark:hover:text-white transition-colors duration-500 tracking-tight select-none"
        >
          Made by Sayan
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 font-mono space-y-2 sm:space-y-0">
        <span>Copyright © 2026 Sayan Ghosh</span>
        <Link href="/hire" className="hover:underline underline-offset-4">
          Hire me
        </Link>
      </div>
    </footer>
  );
}
