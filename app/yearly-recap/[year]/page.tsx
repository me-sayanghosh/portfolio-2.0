import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageJsonLd from '../../../src/components/JsonLd';
import PageShell from '../../../src/components/PageShell';
import { RECAP_YEARS, milestonesFor } from '../../../src/lib/data/recaps';
import { createPageMetadata } from '../../../src/lib/metadata';

type Props = { params: Promise<{ year: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return RECAP_YEARS.map((year) => ({ year: String(year) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  return createPageMetadata({ title: `${year} Recap`, description: `Sayan Ghosh's ${year}, in dated entries.`, path: `/yearly-recap/${year}` });
}

export default async function RecapRoute({ params }: Props) {
  const { year } = await params;
  const entries = milestonesFor(Number(year));
  if (!entries.length) notFound();

  return (
    <PageShell crumb={year} title={`${year} Recap`} description={`Roles, projects and results from ${year}.`}>
      <PageJsonLd path={`/yearly-recap/${year}`} name={`${year} Recap`} description={`Sayan Ghosh's ${year}.`} />
      <ul className="space-y-5">
        {entries.map((m) => (
          <li key={m.title} className="border-l-2 border-amber-500 pl-4">
            <p className="text-xs text-gray-400">{m.month ? `${m.month} ${m.year}` : m.year}</p>
            <h2 className="text-base font-bold text-white">{m.title}</h2>
            <p className="text-sm text-gray-300">{m.detail}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
