import type { Metadata } from 'next';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell, { SectionHeading } from '../../src/components/PageShell';
import { RECAP_YEARS, milestonesFor } from '../../src/lib/data/recaps';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'The whole timeline, from starting my degree to today.';

export const metadata: Metadata = createPageMetadata({ title: 'Retrospective', description, path: '/retrospective' });

export default function RetrospectiveRoute() {
  return (
    <PageShell crumb="Retrospective" title="Retrospective" description={description}>
      <PageJsonLd path="/retrospective" name="Retrospective" description={description} />
      {RECAP_YEARS.map((year) => (
        <section key={year} className="mb-8">
          <SectionHeading>{year}</SectionHeading>
          <ol className="space-y-4 border-l border-white/15 pl-5">
            {milestonesFor(year).map((m) => (
              <li key={m.title}>
                <p className="text-sm font-bold text-white">{m.title}</p>
                <p className="text-xs text-gray-400">{m.month ? `${m.month} · ` : ''}{m.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </PageShell>
  );
}
