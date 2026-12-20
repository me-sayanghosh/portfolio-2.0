import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ViewAllLinkProps {
  href: string;
  label: string;
  className?: string;
}

export function ViewAllLink({ href, label, className = 'mt-5' }: ViewAllLinkProps) {
  return (
    <div className={`flex justify-center ${className}`}>
      <Link href={href} className="btn group">
        {label}
        <ArrowRight className="-ml-2 h-4 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-4 group-hover:opacity-100" />
      </Link>
    </div>
  );
}
