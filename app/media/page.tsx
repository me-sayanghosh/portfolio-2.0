import type { Metadata } from 'next';
import PageJsonLd from '../../src/components/JsonLd';
import PageShell, { SectionHeading } from '../../src/components/PageShell';
import { BIOS } from '../../src/lib/data/bios';
import { CONTACT_EMAIL } from '../../src/lib/constants';
import { BASE_URL } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';
import { PROFILE } from '../../src/lib/profile';

const description = 'Facts, biographies and assets for organisers and writers.';

export const metadata: Metadata = createPageMetadata({ title: 'Media Kit', description, path: '/media' });

export default function MediaRoute() {
  const facts = [
    ['Name', PROFILE.name],
    ['Also known as', 'me-sayanghosh, SayanDev01'],
    ['Role', `${PROFILE.role}, ${PROFILE.company}`],
    ['Based in', PROFILE.location],
    ['Website', BASE_URL],
    ['Email', CONTACT_EMAIL],
  ];

  return (
    <PageShell crumb="Media" title="Media Kit" description={description}>
      <PageJsonLd path="/media" name="Media Kit" description={description} />
      <SectionHeading>Quick facts</SectionHeading>
      <dl className="mb-10 space-y-2 text-sm">
        {facts.map(([label, value]) => (
          <div key={label} className="flex flex-col sm:flex-row sm:gap-4">
            <dt className="sm:w-32 text-gray-400">{label}</dt>
            <dd className="text-gray-200 break-all">{value}</dd>
          </div>
        ))}
      </dl>
      <SectionHeading>Biographies</SectionHeading>
      <h3 className="text-sm font-bold text-white mb-1">Short</h3>
      <p className="text-sm text-gray-300 mb-4">{BIOS.short}</p>
      <h3 className="text-sm font-bold text-white mb-1">Medium</h3>
      <p className="text-sm text-gray-300 mb-10">{BIOS.medium}</p>
    </PageShell>
  );
}
