import Link from 'next/link';
import { Fragment } from 'react';
import { cn } from '../../lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  accentCurrent?: boolean;
}

export default function Breadcrumb({
  items,
  className,
  accentCurrent = false,
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('mb-2.5', className)}>
      <ol className="flex items-center space-x-2 text-xs sm:text-sm text-zinc-500 dark:text-gray-400 font-sans">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && <li aria-hidden="true">/</li>}
              {isLast || !item.href ? (
                <li
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(
                    'font-medium',
                    accentCurrent
                      ? 'text-amber-400 truncate max-w-[140px] sm:max-w-md'
                      : 'text-zinc-950 dark:text-white'
                  )}
                >
                  {item.label}
                </li>
              ) : (
                <li>
                  <Link
                    href={item.href}
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
