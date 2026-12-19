import type { MetadataRoute } from 'next';
import { projectsData } from '../src/features/projects/data/projectsData';
import { blogsData } from '../src/features/blogs/data/blogsData';
import { RECAP_YEARS } from '../src/lib/data/recaps';
import { BASE_URL } from '../src/lib/jsonLd';

export default function sitemap(): MetadataRoute.Sitemap {
  const getSafeDate = (d?: string) => {
    if (!d) return undefined;
    const parsed = new Date(d);
    return isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
  };

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/hire`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/skills`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/publications`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/speaking`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/media`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/who-is-sayan-ghosh`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/yearly-recap`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/retrospective`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/about`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/projects`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blogs`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/experience`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/gallery`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/guestbook`, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const recapPages: MetadataRoute.Sitemap = RECAP_YEARS.map((year) => ({
    url: `${BASE_URL}/yearly-recap/${year}`,
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  const projectPages: MetadataRoute.Sitemap = projectsData.map((project) => ({
    url: `${BASE_URL}/projects/${project.id}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = blogsData.map((blog) => ({
    url: `${BASE_URL}/blogs/${blog.id}`,
    lastModified: getSafeDate(blog.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticPages, ...recapPages, ...projectPages, ...blogPages];
}
