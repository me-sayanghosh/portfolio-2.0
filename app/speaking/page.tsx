import type { Metadata } from 'next';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell, { SectionHeading } from '../../src/components/PageShell';
import { MILESTONES } from '../../src/lib/data/timeline';
import { CONTACT_EMAIL } from '../../src/lib/constants';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'Community work, hackathons and how to invite me.';

export const metadata: Metadata = createPageMetadata({ title: 'Speaking & Community', description, path: '/speaking' });

export default function SpeakingRoute() {
  return (
    <PageShell crumb="Speaking" title="Speaking & Community" description={description}>
      <PageJsonLd path="/speaking" name="Speaking" description={description} />
      <section className="mb-8">
        <SectionHeading>Community</SectionHeading>
        <p className="text-sm text-gray-300 leading-relaxed">
          Core member of DevDotCommunity since January 2025, helping organise developer hackathons and technical workshops,
          mentoring newer developers and doing code reviews.
        </p>
      </section>
      <section className="mb-8">
        <SectionHeading>Hackathons</SectionHeading>
        <ul className="divide-y divide-line border-y border-line">
          {MILESTONES.filter((m) => m.kind === 'win').map((m) => (
            <li key={m.title} className="flex gap-4 py-3">
              <span className="w-10 shrink-0 pt-0.5 font-mono text-xs text-muted">{m.year}</span>
              <span>
                <span className="block text-sm font-semibold text-ink">{m.title}</span>
                <span className="block text-xs text-muted">{m.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <SectionHeading>Invite me</SectionHeading>
        <p className="text-sm text-gray-300 mb-4">For a workshop, mentoring or a hackathon, send the date, audience and format.</p>
        <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Speaking invitation')}`} className="inline-block px-4 py-2 rounded-full border border-white/20 bg-[#222222] text-sm font-semibold text-white">
          Email me
        </a>
      </section>
    </PageShell>
  );
}
