import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { APPS } from '@/lib/apps';
import { LOCAL_SERVICES } from '@/lib/local-services';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE.url}/projects`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    ...LOCAL_SERVICES.map((s) => ({
      url: `${SITE.url}/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...APPS.filter((a) => a.status !== 'coming-soon').map((a) => ({
      url: `${SITE.url}/apps/${a.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ];
}
