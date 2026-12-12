import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { INSIGHT_ARTICLES } from '@/data/insights';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from '@/lib/seo';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildArticleJsonLd(article)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Insights', path: '/insights' },
              { name: article.title, path: `/insights/${article.slug}` },
            ])
          ),
        }}
      />

      <article className="relative pb-12 pt-10 sm:pt-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Back to All Insights</span>
          </Link>

          {/* Stylized Tonal Header Visual */}
          <header className="liquid-glass-mauve mt-6 rounded-glass-lg p-7 sm:p-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
              <span className="rounded-full bg-plum px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-surface">
                {article.category}
              </span>
              <span>AXS Labs Editorial</span>
              <span>•</span>
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="editorial-h1 mt-5 text-3xl sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {article.excerpt}
            </p>
          </header>

          {/* Key Takeaways */}
          <aside className="liquid-glass mt-8 rounded-glass p-6">
            <p className="eyebrow">KEY TAKEAWAYS</p>
            <ul className="mt-4 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-ink/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-plum" strokeWidth={1.8} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Structured H2 / H3 Sections */}
          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-ink/85">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="liquid-glass space-y-2.5 rounded-2xl p-5">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-plum" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {/* Internal Ecosystem Link */}
          <div className="liquid-glass-plum mt-12 flex flex-col items-start justify-between gap-4 rounded-glass-lg p-6 text-surface sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-mauve">
                Connected Capability
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold">
                {article.relatedSolution.label}
              </h3>
              <p className="mt-1 text-sm text-surface/80">{article.relatedSolution.description}</p>
            </div>
            <Link
              href={article.relatedSolution.href}
              className="btn-glass shrink-0 border-white/30 bg-surface text-plum"
            >
              <span>Explore</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </article>

      <FinalCtaBand
        headline="Discuss How This Applies to Your Restaurant."
        body="Speak with our team about building practical direct ordering, WhatsApp automation, and CRM workflows."
        primaryLabel="Book a Consultation"
        primaryHref="/contact"
        secondaryLabel="More Insights"
        secondaryHref="/insights"
      />
    </>
  );
}
