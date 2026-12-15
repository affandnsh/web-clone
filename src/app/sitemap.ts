import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.domain,
      lastModified: new Date('2026-12-15'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
  ];
}
