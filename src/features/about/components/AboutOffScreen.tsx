import Link from 'next/link';
import { SectionHeading } from '../../../components/PageShell';

export default function AboutOffScreen() {
  return (
    <section className="pt-6">
      <SectionHeading>Off-screen</SectionHeading>
      <Link href="/gallery" aria-label="Open the gallery" className="grid grid-cols-3 gap-2">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <img key={n} src={`/gallery/gallery-${n}.webp`} alt="" loading="lazy" className="w-full aspect-square object-cover rounded-xl border border-white/10" />
        ))}
      </Link>
    </section>
  );
}
