import Link from 'next/link';
import { SectionHeading } from '../../../components/PageShell';

const LINKS: { href: string; title: string; text: string }[] = [
  { href: '/experience', title: 'Experience', text: 'Roles and internships.' },
  { href: '/projects', title: 'Projects', text: 'What I have built.' },
  { href: '/skills', title: 'Skills', text: 'Languages and tools.' },
  { href: '/media', title: 'Media kit', text: 'Biographies and assets.' },
];

export default function AboutKeepReading() {
  return (
    <section className="pt-6">
      <SectionHeading>Keep reading</SectionHeading>
      <div className="grid sm:grid-cols-2 gap-3">
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} className="p-4 rounded-2xl bg-[#181818] border border-white/10 hover:border-white/30">
            <p className="text-sm font-bold text-white">{link.title}</p>
            <p className="text-xs text-gray-400 mt-1">{link.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
