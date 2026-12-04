import type { Metadata } from 'next';
import { ProjectsPage } from '../../src/features/projects';
import { projectsData } from '../../src/features/projects/data/projectsData';
import { buildBreadcrumbSchema, buildCollectionSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Projects',
  description:
    'Explore web apps, AI tools, and scalable software systems built by Sayan Ghosh including DropTalk, HoopIt, PrepDost, and CodeReviewer AI.',
  ogDescription:
    'Explore web applications, real-time architectures, and AI tools built by Sayan Ghosh.',
  path: '/projects',
});

export default function ProjectsRoute() {
  const collection = buildCollectionSchema(
    'Projects by Sayan Ghosh',
    'Curated list of software engineering projects, web applications, and AI systems built by Sayan Ghosh.',
    '/projects',
    projectsData.map((p) => ({
      name: p.title,
      url: `/projects/${p.id}`,
      description: p.overview,
      image: p.bannerImg,
    }))
  );

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
  ]);

  const jsonLd = createGraphJsonLd(collection, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectsPage />
    </>
  );
}
