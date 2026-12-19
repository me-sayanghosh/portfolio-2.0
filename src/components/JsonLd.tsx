import { BASE_URL, buildBreadcrumbSchema, createGraphJsonLd } from '../lib/jsonLd';

export default function PageJsonLd({ path, name, description }: { path: string; name: string; description: string }) {
  const url = `${BASE_URL}${path}`;
  const data = createGraphJsonLd(
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name, description, about: { '@id': `${BASE_URL}/#person` } },
    buildBreadcrumbSchema([{ name: 'Home', url: '/' }, { name, url: path }])
  );

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
