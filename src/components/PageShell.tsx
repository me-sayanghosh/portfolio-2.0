import Breadcrumb from './ui/Breadcrumb';

interface PageShellProps {
  crumb: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageShell({ crumb, title, description, children }: PageShellProps) {
  return (
    <div className="pt-3 sm:pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
      <header className="mb-8">
        <h1 className="font-bricolage text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
          {title}<span className="text-amber-500">.</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed">{description}</p>
      </header>
      {children}
    </div>
  );
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="scroll-mt-24 font-bricolage text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
      {children} <span className="text-amber-500">.</span>
    </h2>
  );
}
