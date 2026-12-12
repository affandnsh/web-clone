'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from '@/data/insights';
import { cn } from '@/lib/cn';

export function InsightsFilterGrid() {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div>
      {/* Liquid Glass Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="flex flex-wrap gap-2"
      >
        {INSIGHT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-full px-3.5 py-2 text-xs font-medium transition-all',
                active
                  ? 'bg-plum text-surface shadow-plum-glow'
                  : 'liquid-glass text-ink/85 hover:text-plum'
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Filtered Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/insights/${article.slug}`}
            className="liquid-glass-mauve group flex flex-col justify-between rounded-glass-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-hover"
          >
            <div>
              {/* Stylized Tonal Header Thumbnail */}
              <div className="mb-5 flex h-32 flex-col justify-between rounded-2xl border border-white/75 bg-gradient-to-br from-surface/90 via-recessed/70 to-mauve/30 p-4">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.15em] text-plum">
                  <span>{article.category}</span>
                  <span className="text-muted">{article.readTime}</span>
                </div>
                <p className="text-[11px] font-medium text-muted">AXS Labs Editorial</p>
              </div>

              <h2 className="font-display text-xl font-semibold leading-snug text-ink group-hover:text-plum">
                {article.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{article.excerpt}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/55 pt-4 text-xs font-medium text-plum">
              <span>{article.publishedAt}</span>
              <span className="inline-flex items-center gap-1">
                Read Article <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
