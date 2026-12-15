import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import type { FAQItem } from '@/data/faqs';
import type { InsightArticle } from '@/data/insights';

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE.domain}${path === '/' ? '' : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: `${SITE.domain}/og-banner.png`,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — Restaurant Digital Infrastructure`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE.domain}/og-banner.png`],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.domain,
    email: SITE.contact.emailPrimary,
    telephone: SITE.contact.teamPhoneDisplay,
    description: SITE.shortTagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14/1, Mofidul Islam Lane',
      addressLocality: 'Kolkata',
      postalCode: '700014',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    sameAs: [SITE.contact.instagramUrl, SITE.contact.facebookUrl],
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.supportingStatement,
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE.domain}${path}`,
    provider: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.domain}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildArticleJsonLd(article: InsightArticle) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: 'AXS Labs Editorial',
      url: SITE.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.domain,
    },
    mainEntityOfPage: `${SITE.domain}/insights/${article.slug}`,
  };
}
