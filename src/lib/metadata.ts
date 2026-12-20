import type { Metadata } from 'next';
import { BASE_URL, SITE_NAME } from './jsonLd';

// Pages with their own picture in public/og, drawn by scripts/og-images.mjs
const OG_PAGES = [
  'about', 'projects', 'blogs', 'experience', 'skills', 'hire', 'guestbook', 'gallery', 'publications', 'speaking', 'media',
  'who-is-sayan-ghosh', 'yearly-recap', 'yearly-recap/2026', 'yearly-recap/2025', 'yearly-recap/2023', 'retrospective',
];

export const ogImageFor = (path: string) => {
  const page = path.slice(1);
  return `/og/${OG_PAGES.includes(page) ? page.replace('/', '-') : 'home'}.jpg`;
};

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
    url: ogImageFor(path),
    width: 1200,
    height: 630,
    alt: `${title} | ${SITE_NAME}`,
    type: 'image/jpeg',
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
