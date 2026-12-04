import type { Metadata } from 'next';
import { AboutPage } from '../../src/features/about';
import { BASE_URL, buildBreadcrumbSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'About Me',
  description:
    'About Sayan Ghosh — Full-Stack Developer and AI Engineer based in Kalyani, India. Read about my engineering background, technical journey, tech stack, and values.',
  ogDescription:
    'Learn more about Sayan Ghosh, his technical background, engineering journey, and core software stack.',
  path: '/about',
  ogType: 'profile',
});

export default function AboutRoute() {
  const aboutPage = {
    '@type': 'AboutPage',
    '@id': `${BASE_URL}/about#webpage`,
    url: `${BASE_URL}/about`,
    name: 'About Sayan Ghosh | Full-Stack & AI Engineer',
    description:
      'Background, engineering journey, skills, values, and community contributions of Sayan Ghosh.',
    mainEntity: {
      '@id': `${BASE_URL}/#person`,
    },
  };

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  const jsonLd = createGraphJsonLd(aboutPage, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPage />
    </>
  );
}
