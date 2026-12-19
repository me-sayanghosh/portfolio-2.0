import type { Metadata } from 'next';
import { HomePage } from '../src/features/home';
import { BASE_URL, createGraphJsonLd, websiteEntity } from '../src/lib/jsonLd';
import { createPageMetadata } from '../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Sayan Ghosh',
  absoluteTitle: 'Sayan Ghosh | Full-Stack & AI Engineer',
  description:
    'Official portfolio of Sayan Ghosh — Full-Stack Developer, AI Engineer, and Open-Source Builder based in Kalyani, West Bengal.',
  ogDescription:
    'Full-stack developer and AI engineer building web apps, APIs, and distributed systems in Kalyani, India.',
  image: {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Sayan Ghosh - Full-Stack Developer & AI Engineer',
    type: 'image/png',
  },
});

export default function HomeRoute() {
  const homeJsonLd = createGraphJsonLd(websiteEntity, {
    '@type': 'ProfilePage',
    '@id': `${BASE_URL}/#profile`,
    url: `${BASE_URL}/`,
    name: 'Sayan Ghosh — Portfolio & Profile',
    description:
      'Official portfolio of Sayan Ghosh — Full-Stack Developer, AI Enthusiast, and Open-Source Builder based in Kalyani, West Bengal.',
    isPartOf: {
      '@id': `${BASE_URL}/#website`,
    },
    mainEntity: {
      '@id': `${BASE_URL}/#person`,
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomePage />
    </>
  );
}
