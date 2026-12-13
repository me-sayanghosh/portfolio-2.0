import type { Metadata } from 'next';
import { BASE_URL, SITE_NAME } from './jsonLd';

interface PageMetadataOptions {
  title: string;
  absoluteTitle?: string;
  description: string;
  ogDescription?: string;
  ogTitle?: string;
  twitterTitle?: string;
  path?: string;
  ogType?: 'website' | 'profile' | 'article';
  keywords?: string[];
  publishedTime?: string;
  authors?: string[];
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
  ogTitle,
  twitterTitle,
  path = '',
  ogType = 'website',
  keywords,
  publishedTime,
  authors,
  image = {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: `${title} | ${SITE_NAME}`,
    type: 'image/png',
  },
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path ? `${BASE_URL}${path}` : BASE_URL;
  const fullTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle ?? fullTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: ogType,
      ...(ogType === 'article' && publishedTime ? { publishedTime } : {}),
      ...(ogType === 'article' && authors ? { authors } : {}),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle ?? fullTitle,
      description: ogDescription,
      creator: '@SayanDev01',
      images: [image.url],
    },
  };
}
