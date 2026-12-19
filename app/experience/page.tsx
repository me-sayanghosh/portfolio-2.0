import type { Metadata } from 'next';
import { ExperiencePage } from '../../src/features/experience';
import { experiencesData } from '../../src/features/experience/data/experiencesData';
import { buildBreadcrumbSchema, buildCollectionSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Work Experience',
  description:
    'Work experience, engineering internships, and technical roles held by Sayan Ghosh at RealAI Solutions, PHICSIT InfoTech, and Sewakunj Technologies.',
  ogDescription:
    'Software engineering roles held by Sayan Ghosh.',
  path: '/experience',
});

export default function ExperienceRoute() {
  const collection = buildCollectionSchema(
    'Work Experience of Sayan Ghosh',
    'Jobs, internships, freelance work and community roles.',
    '/experience',
    experiencesData.map((e) => ({
      name: `${e.title} at ${e.company}`,
      url: `/experience#${e.id}`,
      description: e.description,
      image: e.logo,
    }))
  );

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Experience', url: '/experience' },
  ]);

  const jsonLd = createGraphJsonLd(collection, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ExperiencePage />
    </>
  );
}
