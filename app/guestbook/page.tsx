import type { Metadata } from 'next';
import { GuestbookPage } from '../../src/features/guestbook';
import { BASE_URL, buildBreadcrumbSchema, buildGuestbookSchema, createGraphJsonLd } from '../../src/lib/jsonLd';
import { createPageMetadata } from '../../src/lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Guestbook',
  description: 'Leave a note so I know you were here. "Write something. Future me will smile."',
  path: '/guestbook',
  image: {
    url: `${BASE_URL}/assets/guestbook-og.jpg`,
    width: 853,
    height: 242,
    alt: 'Guestbook — Write something. Future me will smile.',
    type: 'image/jpeg',
  },
});

export default function GuestbookRoute() {
  const jsonLd = createGraphJsonLd(
    buildGuestbookSchema(),
    buildBreadcrumbSchema([
      { name: 'Home', url: '/' },
      { name: 'Guestbook', url: '/guestbook' },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GuestbookPage />
    </>
  );
}
