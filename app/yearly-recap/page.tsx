import type { Metadata } from 'next';
import Link from 'next/link';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell from '../../src/components/PageShell';
import { RECAP_YEARS, milestonesFor } from '../../src/lib/data/recaps';
import { createPageMetadata } from '../../src/lib/metadata';

const description = 'What happened, one year at a time.';

export const metadata: Metadata = createPageMetadata({ title: 'Yearly Recaps', description, path: '/yearly-recap' });

export default function RecapsRoute() {
  return (
    <PageShell crumb="Yearly Recap" title="Yearly Recaps" description={description}>
      <PageJsonLd path="/yearly-recap" name="Yearly Recaps" description={description} />
      <div className="grid sm:grid-cols-3 gap-3">
        {RECAP_YEARS.map((year) => (
          <Link key={year} href={`/yearly-recap/${year}`} className="p-5 rounded-2xl bg-[#181818] border border-white/10 hover:border-white/30">
            <p className="text-2xl font-bold text-white">{year}</p>
            <p className="text-xs text-gray-400 mt-1">{milestonesFor(year).length} entries</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
