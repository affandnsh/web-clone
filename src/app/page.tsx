import React from 'react';
import type { Metadata } from 'next';
import { HOMEPAGE_COPY } from '@/data/homepage';
import { buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { IndustrySection } from '@/components/sections/IndustrySection';
import { InfrastructureSection } from '@/components/sections/InfrastructureSection';
import { PhilosophySection } from '@/components/sections/PhilosophySection';
import { EcosystemSection } from '@/components/sections/EcosystemSection';
import { CapabilitiesSection } from '@/components/sections/CapabilitiesSection';
import { DashboardShowcase } from '@/components/sections/DashboardShowcase';
import { WhyAXSSection } from '@/components/sections/WhyAXSSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { FAQSection } from '@/components/sections/FAQSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';
import { LegalFolderSection } from '@/components/sections/LegalFolderSection';

export const metadata: Metadata = buildPageMetadata({
  title: 'AXS Labs — The Digital Infrastructure & Growth Partner for Restaurants',
  description:
    'We partner with restaurants to architect, implement and manage the digital infrastructure behind smarter operations, stronger customer relationships and sustainable growth.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(HOMEPAGE_COPY.faq.items)),
        }}
      />

      {/* SECTION 01 — HERO / FIRST IMPRESSION */}
      <HeroSection />

      {/* SECTION 02 — WHO WE ARE */}
      <AboutSection />

      {/* SECTION 03 — THE CHANGING RESTAURANT INDUSTRY */}
      <IndustrySection />

      {/* SECTION 04 — WHY DIGITAL INFRASTRUCTURE MATTERS */}
      <InfrastructureSection />

      {/* SECTION 05 — OUR PHILOSOPHY */}
      <PhilosophySection />

      {/* SECTION 06 — THE AXS ECOSYSTEM */}
      <EcosystemSection />

      {/* SECTION 07 — WHAT WE BUILD */}
      <CapabilitiesSection />

      {/* SECTION 08 — INSIDE THE AXS EXPERIENCE */}
      <DashboardShowcase />

      {/* SECTION 09 — WHY AXS LABS */}
      <WhyAXSSection />

      {/* SECTION 10 — HOW WE WORK */}
      <ProcessSection />

      {/* SECTION 11 — FAQ */}
      <FAQSection />

      {/* SECTION 12 — FINAL CTA */}
      <FinalCTASection />

      {/* LEGAL SECTION — GLASSMORPHISM FOLDER CARDS */}
      <LegalFolderSection />
    </>
  );
}
