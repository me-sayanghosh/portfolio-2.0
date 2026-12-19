import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailPage } from '../../../src/features/projects';
import { projectsData } from '../../../src/features/projects/data/projectsData';
import { buildBreadcrumbSchema, buildProjectSchema, createGraphJsonLd } from '../../../src/lib/jsonLd';
import { createPageMetadata } from '../../../src/lib/metadata';

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  const description = project.overview.slice(0, 160);

  return createPageMetadata({
    title: project.title,
    description,
    ogDescription: project.subtitle,
    path: `/projects/${project.id}`,
    ogType: 'article',
    keywords: [project.title, ...project.tags, 'Sayan Ghosh', 'Project', 'Full-Stack'],
    image: {
      url: `/projects/${project.id}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: `${project.title} by Sayan Ghosh`,
      type: 'image/png',
    },
  });
}

export default async function ProjectDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const projectSchema = buildProjectSchema(project);
  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.title, url: `/projects/${project.id}` },
  ]);
  const jsonLd = createGraphJsonLd(projectSchema, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailPage projectId={id} />
    </>
  );
}
