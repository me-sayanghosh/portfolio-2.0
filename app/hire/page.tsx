import type { Metadata } from 'next';
import { HirePage } from '../../src/features/hire';
import { BASE_URL, buildBreadcrumbSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

const description =
  'Hire Sayan Ghosh, a full-stack developer in Kalyani, India. Experience, projects, skills, resume and contact details.';

export const metadata: Metadata = createPageMetadata({
  title: 'Hire Me',
  description,
  path: '/hire',
  ogType: 'profile',
  image: {
    url: '/hire/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Hire Sayan Ghosh, full-stack developer',
    type: 'image/png',
  },
});

export default function HireRoute() {
  const hirePage = {
    '@type': 'ProfilePage',
    '@id': `${BASE_URL}/hire#webpage`,
    url: `${BASE_URL}/hire`,
    name: 'Hire Sayan Ghosh',
    description,
    mainEntity: {
      '@id': `${BASE_URL}/#person`,
    },
  };

  const breadcrumbs = buildBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Hire me', url: '/hire' },
  ]);

  const jsonLd = createGraphJsonLd(hirePage, breadcrumbs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HirePage />
    </>
  );
}
