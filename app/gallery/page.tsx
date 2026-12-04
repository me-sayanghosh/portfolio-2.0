import type { Metadata } from 'next';
import GalleryPage from '../../src/features/gallery/GalleryPage';
import { buildBreadcrumbSchema, buildGallerySchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Gallery & Community Moments',
  description:
    'Life outside the code editor: tech meetups, community conferences, hackathon wins, and moments with developer communities.',
  ogDescription:
    'Tech meetups, developer conferences, hackathon stages, and community keynotes attended by Sayan Ghosh.',
  path: '/gallery',
  image: {
    url: '/gallery/gallery-1.webp',
    width: 1200,
    height: 630,
    alt: 'Sayan Ghosh Gallery',
  },
});

export default function GalleryRoute() {
  const jsonLd = createGraphJsonLd(
    buildGallerySchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Gallery', url: '/gallery' },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GalleryPage />
    </>
  );
}
