import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { INSIGHT_ARTICLES } from '@/data/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/lync',
    '/studio',
    '/axsessories',
    '/about',
    '/insights',
    '/pricing',
    '/contact',
    '/terms-and-conditions',
    '/privacy-policy',
    '/cookie-policy',
    '/disclaimer',
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE.domain}${route}`,
    lastModified: new Date('2026-07-28'),
    changeFrequency: route === '' || route === '/insights' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/lync' || route === '/studio' ? 0.9 : 0.7,
  }));

  const articleEntries: MetadataRoute.Sitemap = INSIGHT_ARTICLES.map((article) => ({
    url: `${SITE.domain}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticEntries, ...articleEntries];
}
