import type { Metadata } from 'next';
import { AboutPage } from '../../src/features/about';
import { BASE_URL, buildBreadcrumbSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'About Me',
  description:
    'About Sayan Ghosh — Full-Stack Developer and AI Engineer based in Kalyani, India. My background, tech stack and community work.',
  ogDescription:
    'The background and tech stack of Sayan Ghosh.',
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
      'Background, skills and community work of Sayan Ghosh.',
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
