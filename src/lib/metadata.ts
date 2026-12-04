import type { Metadata } from 'next';
import { BASE_URL } from './jsonLd';

interface PageMetadataOptions {
  title: string;
  absoluteTitle?: string;
  description: string;
  ogDescription?: string;
  path?: string;
  ogType?: 'website' | 'profile' | 'article';
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
    type?: string;
  };
}

export function createPageMetadata({
  title,
  absoluteTitle,
  description,
  ogDescription = description,
  path = '',
  ogType = 'website',
  image = {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: `${title} | Sayan Ghosh`,
    type: 'image/png',
  },
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path ? `${BASE_URL}${path}` : BASE_URL;
  const fullTitle = absoluteTitle ?? `${title} | Sayan Ghosh`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: ogDescription,
      url: canonicalUrl,
      type: ogType,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: ogDescription,
      images: [image.url],
    },
  };
}
