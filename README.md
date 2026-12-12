# AXS Labs — Official Corporate Website (`axslabs.in`)

**AXS Labs — The Digital Infrastructure Partner for Restaurants.**  
A mobile-first, SEO-first Next.js App Router corporate web platform built for **AXS Labs** (Kolkata, West Bengal, India), uniting restaurant technology, intelligent automation, hospitality marketing, and CRM retention.

## Design System — Liquid Glass & Editorial Palette

| Role | Hex Code | Usage |
|---|---|---|
| **Primary Background** | `#F7F3EF` | Main page canvas (warm beige / soft ivory) |
| **Secondary Background** | `#E9DFD6` | Alternating section bands, recessed panels |
| **Brand Mauve (Light)** | `#B9A5B5` | Glass panel tints, badges, ambient radial glows |
| **Deep Mauve (Dark Contrast)** | `#382A32` | Primary CTAs, active pills, dark glass feature cards |
| **Primary Text** | `#29262B` | Headings and primary body copy |
| **Secondary Text** | `#77717A` | Muted subtitles, eyebrows, captions, metadata |
| **Card Surface** | `#FCF9F6` | Translucent Liquid Glass base surfaces |
| **Hairline Border** | `#E8DED9` | Subtle separators, accordion rules, card frames |

## Tech Stack

- **Framework**: Next.js `15.5.29` (App Router, SSR/SSG)
- **Language**: TypeScript + React 18
- **Styling**: Tailwind CSS + custom Liquid Glass utilities (`backdrop-filter: blur(...) saturate(...)`)
- **Motion & Smooth Scrolling**: GSAP (`gsap` + `ScrollTrigger`) synced with Lenis (`lenis`), velocity-reactive Jelly Scroll, and `prefers-reduced-motion` support
- **Interactive Gooey FAB**: `liquid-gooey` (`<Liquid>`) floating radial contact trigger
- **Typography & Icons**: `next/font/google` (`Plus Jakarta Sans` + `Inter`) & `lucide-react`

## Routes & Architecture

- **`/` (Home)**: 12-section editorial showcase including Live Impact Index Peak Charts, Four Pillars (Jelly Scroll), Ecosystem Hub, AXS Lync & AXS Studio previews, Lowtide-style Warp Carousel, 4-step process, Stacked Overlapping Deck, Insights preview, single-open FAQ (`1st` item open by default), and 2 interactive Legal & Trust Liquid Glass Folders above the Final CTA.
- **`/lync` (AXS Lync)**: Technology & automation division covering custom websites, direct ordering, digital menus, WhatsApp AI assistant, optional POS & KOT, QR/NFC table ordering, local SEO, workflow automation, Curved 3D Central Dashboard gallery, and existing POS integration scope (PetPooja, Posist, Zoho POS).
- **`/studio` (AXS Studio)**: Brand, marketing & customer intelligence division covering branding & creative Fanned Deck, channel tabs (`Social Media`, `Meta Ads`, `Google Ads`, `SEO & Reputation`, `Offline & Guerrilla`), segmented CRM explorer, automated retention/win-back/non-monetary Rewards Wallet, and marketing analytics.
- **`/axsessories` (AXSessories)**: Supporting physical QR/NFC tabletop standee collection (`Artisan`, `Xeno`, `Sculpt`), digital touchpoint destinations, and Phase-2 placeholder pricing cards.
- **`/about` (About Us)**: Story, mission, vision, 7 core principles, Stacked Deck approach, and Drag-to-Spin 3D Spiral Gallery.
- **`/insights` & `/insights/[slug]`**: Category-filtered editorial hub with 10 statically generated hospitality articles and `Article` + `BreadcrumbList` JSON-LD.
- **`/pricing`**: Tabbed Phase-2 pricing architecture (`AXS Lync`, `AXS Studio`, `Full Ecosystem`, `AXSessories`) with custom proposal routing.
- **`/contact` & `/api/contact`**: Validated enquiry form with honeypot spam check, rate limiting, and verified Kolkata contact channels (`contact.axslabs@gmail.com`, `+91 70039 51988`, `+91 91230 04152`).
- **Legal & Governance**: `/terms-and-conditions` (4 interactive Liquid Glass Folders + full verbatim reader, Effective Date `28.07.2026`), `/privacy-policy`, `/cookie-policy` (interactive consent toggles), and `/disclaimer`.
- **Technical SEO**: Dynamic `/sitemap.xml`, `/robots.txt`, and `Organization`, `WebSite`, `Service`, `FAQPage`, `Article`, and `BreadcrumbList` JSON-LD.

## Security & Deployment

- `vercel.json`: Enforces Content Security Policy (`CSP`), `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy` without any catch-all SPA rewrite so Next.js App Router and `/api/contact` handle routing directly.
- `public/.well-known/security.txt`: Security disclosure contact (`mailto:contact.axslabs@gmail.com`).
- Official Contact: `contact.axslabs@gmail.com`

## Running Locally

```bash
# Start development server
npm run dev

# Run TypeScript check
npm run typecheck

# Build for production
npm run build

# Start production server
npm run start
```
