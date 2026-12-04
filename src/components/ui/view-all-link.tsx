import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ViewAllLinkProps {
  href: string;
  label: string;
  className?: string;
}

/**
 * Centered pill CTA linking to the full section archive in both light and dark modes.
 */
export function ViewAllLink({ href, label, className = 'mt-6' }: ViewAllLinkProps) {
  return (
    <div className={`flex justify-center ${className}`}>
      <Link
        href={href}
        className="px-6 py-2.5 rounded-full border border-zinc-200 hover:border-zinc-300 dark:border-white/20 dark:hover:border-white/30 bg-white hover:bg-zinc-100 dark:bg-[#181818] dark:hover:bg-neutral-800 text-zinc-900 dark:text-white font-medium text-xs sm:text-sm shadow-sm dark:shadow-md transition-all active:scale-95 cursor-pointer flex items-center space-x-2 group"
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4 text-zinc-700 dark:text-white group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
