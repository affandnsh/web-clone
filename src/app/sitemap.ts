import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { INSIGHT_ARTICLES } from '@/data/insights';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-15');

  const staticRoutes = [
    { path: '', priority: 1.0 },
    { path: '/about', priority: 0.9 },
    { path: '/axs-lync', priority: 0.95 },
    { path: '/axs-studio', priority: 0.95 },
    { path: '/axsessories', priority: 0.9 },
    { path: '/services', priority: 0.9 },
    { path: '/pricing', priority: 0.85 },
    { path: '/insights', priority: 0.85 },
    { path: '/legal', priority: 0.7 },
    { path: '/contact', priority: 0.9 },
    { path: '/terms-and-conditions', priority: 0.6 },
    { path: '/privacy-policy', priority: 0.6 },
    { path: '/cookie-policy', priority: 0.5 },
    { path: '/disclaimer', priority: 0.5 },
  ].map((route) => ({
    url: `${SITE.domain}${route.path}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route.priority,
  }));

  const articleRoutes = INSIGHT_ARTICLES.map((article) => ({
    url: `${SITE.domain}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...articleRoutes];
}
