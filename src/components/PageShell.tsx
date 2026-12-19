import Breadcrumb from './ui/Breadcrumb';

interface PageShellProps {
  crumb: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

export default function PageShell({ crumb, title, description, children }: PageShellProps) {
  return (
    <div className="pt-3 md:pt-10 pb-10 max-w-3xl mx-auto px-4 sm:px-6">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: crumb }]} />
      <header className="mb-8">
        <h1 className="dot mb-2 font-display text-4xl leading-none text-ink sm:text-5xl">{title}</h1>
        <p className="max-w-2xl leading-relaxed text-muted">{description}</p>
      </header>
      {children}
    </div>
  );
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="dot mb-4 scroll-mt-24 font-display text-3xl leading-none text-ink sm:text-4xl">
      {children}
    </h2>
  );
}
