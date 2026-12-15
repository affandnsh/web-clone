export type InsightCategory =
  | 'All'
  | 'Restaurant Technology'
  | 'Restaurant Automation'
  | 'Direct Ordering'
  | 'Restaurant CRM'
  | 'Customer Retention'
  | 'WhatsApp Automation'
  | 'Restaurant Marketing'
  | 'Local SEO'
  | 'Digital Transformation';

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Restaurant Technology',
  'Restaurant Automation',
  'Direct Ordering',
  'Restaurant CRM',
  'Customer Retention',
  'WhatsApp Automation',
  'Restaurant Marketing',
  'Local SEO',
  'Digital Transformation',
];

export interface InsightSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: Exclude<InsightCategory, 'All'>;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: InsightSection[];
  relatedSolution: {
    label: string;
    href: string;
    description: string;
  };
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'why-restaurants-should-build-their-own-direct-ordering-channels',
    title: 'Why Restaurants Should Build Their Own Direct Ordering Channels',
    metaTitle: 'Why Restaurants Should Build Direct Ordering Channels | AXS Labs',
    metaDescription:
      'How independent restaurants in Kolkata and across India can protect margins and own guest relationships through direct ordering websites.',
    category: 'Direct Ordering',
    readTime: '6 min read',
    publishedAt: '2026-08-04',
    updatedAt: '2026-08-04',
    excerpt:
      'Third-party aggregators help diners discover new kitchens, but relying on rented channels alone leaves restaurants with thin margins and zero visibility into repeat customers.',
    keyTakeaways: [
      'Discovery platforms and direct ordering serve different roles in a balanced restaurant strategy.',
      'Direct channels allow restaurants to structure menus, pricing, and settlements directly to their own bank account.',
      'Capturing consent-based guest details turns one-time delivery orders into long-term dining relationships.',
    ],
    sections: [
      {
        heading: 'The difference between discovery and ownership',
        paragraphs: [
          'For many restaurants in Kolkata and other Indian cities, third-party delivery apps solved an immediate distribution problem: getting listed where hungry customers already browse. Yet as order volume grows, relying exclusively on external marketplaces creates structural vulnerability.',
          'When every repeat order flows through an intermediary, the restaurant neither controls how its brand is presented nor retains direct communication rights with its most loyal diners.',
        ],
      },
      {
        heading: 'What changes when repeat guests order directly',
        paragraphs: [
          'A fast, mobile-first direct ordering channel does not require abandoning marketplace discovery overnight. Instead, it gives returning guests a frictionless owned path—linked from your Google Business Profile, Instagram bio, dining tables, and takeaway packaging.',
        ],
        bullets: [
          'Payments route directly to the restaurant’s designated payment gateway or bank account.',
          'Menu presentation, combo logic, and seasonal specials update without marketplace layout limits.',
          'Consent-based phone numbers and order history feed directly into your restaurant CRM.',
        ],
      },
      {
        heading: 'Designing a direct ordering flow guests actually finish',
        paragraphs: [
          'High cart abandonment happens when restaurant websites feel slow or cluttered on mobile data. Clear category navigation, instant item modifiers, transparent delivery or pickup steps, and familiar UPI/card checkout make direct ordering effortless.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore AXS Lync Direct Ordering',
      href: '/axs-lync#direct-ordering',
      description: 'See how AXS Lync builds direct ordering infrastructure around your menu and payment gateway.',
    },
  },
  {
    slug: 'how-restaurant-crm-can-improve-customer-retention',
    title: 'How Restaurant CRM Can Improve Customer Retention',
    metaTitle: 'How Restaurant CRM Improves Customer Retention | AXS Labs',
    metaDescription:
      'Learn how structured restaurant CRM profiles, order recency tracking, and consent-based outreach help hospitality brands encourage repeat visits.',
    category: 'Restaurant CRM',
    readTime: '5 min read',
    publishedAt: '2026-08-11',
    updatedAt: '2026-08-11',
    excerpt:
      'Most restaurants treat every Tuesday walk-in and every repeat online guest like a stranger. A restaurant CRM turns scattered billing touchpoints into clear relationship memory.',
    keyTakeaways: [
      'A hospitality CRM connects ordering, reservation, and opt-in marketing signals into unified guest profiles.',
      'Recency and frequency patterns reveal which regulars are drifting away before they vanish.',
      'Consent-first communication protects trust while making offers genuinely relevant.',
    ],
    sections: [
      {
        heading: 'Why general spreadsheets fail hospitality teams',
        paragraphs: [
          'Collecting phone numbers on paper feedback slips or isolated POS exports rarely translates into better guest experiences. Without context—what someone enjoys, how often they visit, and when they last ordered—outreach becomes generic broadcast noise.',
          'A dedicated restaurant CRM organises consent-based guest profiles alongside order frequency, average spend, and engagement history.',
        ],
      },
      {
        heading: 'Turning guest memory into thoughtful hospitality',
        paragraphs: [
          'When CRM segments distinguish a first-time café visitor from a family that orders every weekend, your communication becomes timely rather than intrusive.',
        ],
        bullets: [
          'Recognise milestone visits and birthdays where guests have opted in.',
          'Spot declining order frequency early with configurable 30, 60, or 90-day inactivity rules.',
          'Measure whether seasonal invitations actually bring past diners back to your tables.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore AXS Studio CRM',
      href: '/axs-studio#restaurant-crm',
      description: 'Discover how AXS Studio structures customer intelligence and segmentation for restaurants.',
    },
  },
  {
    slug: 'understanding-customer-lifetime-value',
    title: 'Understanding Customer Lifetime Value',
    metaTitle: 'Understanding Customer Lifetime Value for Restaurants | AXS Labs',
    metaDescription:
      'A practical guide to measuring and improving Customer Lifetime Value (CLV) using average order value, visit frequency, and retention discipline.',
    category: 'Customer Retention',
    readTime: '6 min read',
    publishedAt: '2026-08-18',
    updatedAt: '2026-08-18',
    excerpt:
      'Acquiring a new diner costs significantly more effort than welcoming back someone who already enjoyed your food. Customer Lifetime Value brings clarity to that math.',
    keyTakeaways: [
      'CLV reflects average order value, visit frequency, and relationship longevity—when sufficient data is tracked.',
      'Small improvements in second-visit conversion compound dramatically over a year.',
      'CLV estimates should guide smarter retention investments rather than rigid vanity scoring.',
    ],
    sections: [
      {
        heading: 'Looking beyond the single bill',
        paragraphs: [
          'Daily sales reports tell you what happened in the kitchen today, not how durable your customer base is. Two outlets can post identical monthly revenue while operating on completely different foundations: one chasing constant new ad traffic, the other sustained by recurring neighbourhood regulars.',
        ],
      },
      {
        heading: 'The three practical levers behind CLV',
        paragraphs: [
          'Where sufficient direct order and visit history permits, restaurants can examine three connected indicators: how much a guest typically spends, how frequently they return, and how long they remain active.',
        ],
        bullets: [
          'Average Order Value (AOV): thoughtful digital menu pairings and direct combo prompts.',
          'Visit & Order Frequency: structured follow-ups and loyalty wallets (non-monetary reward tracking).',
          'Retention Horizon: proactive win-back nudges before a seasonal lapse becomes permanent.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore Retention & Analytics',
      href: '/axs-studio#customer-retention',
      description: 'Learn how AXS Studio connects repeat patterns with automated retention journeys.',
    },
  },
  {
    slug: 'how-whatsapp-automation-can-simplify-restaurant-communication',
    title: 'How WhatsApp Automation Can Simplify Restaurant Communication',
    metaTitle: 'WhatsApp Automation for Restaurants | AXS Labs',
    metaDescription:
      'How structured WhatsApp AI assistants handle routine menu, timing, and booking enquiries while keeping staff focused on service.',
    category: 'WhatsApp Automation',
    readTime: '5 min read',
    publishedAt: '2026-08-25',
    updatedAt: '2026-08-25',
    excerpt:
      'During peak dinner service, missed phone calls and delayed WhatsApp replies quietly cost tables and takeaway orders. Structured automation fixes responsiveness without losing warmth.',
    keyTakeaways: [
      'Most incoming restaurant messages ask repetitive questions about hours, parking, menu items, and reservations.',
      'WhatsApp AI assistants respond instantly 24/7 and hand off nuanced requests to human hosts.',
      'All automation should respect Meta and WhatsApp Business policies and guest consent.',
    ],
    sections: [
      {
        heading: 'The peak-hour communication bottleneck',
        paragraphs: [
          'Between 7:30 PM and 10:00 PM, floor managers and reception desks are balancing walk-ins, kitchen pacing, and billing. Answering the same ten WhatsApp messages about veg/non-veg options, table availability, or Google Maps directions takes real staff focus.',
        ],
      },
      {
        heading: 'Structured workflows that feel helpful, not robotic',
        paragraphs: [
          'Modern WhatsApp Business workflows can answer verified menu and timing questions immediately, share direct ordering links, capture table reservation details, and notify your team only when personal attention is needed.',
        ],
        bullets: [
          'Instant responses to opening hours, location pins, and dietary queries.',
          'Guided reservation and private-dining enquiry collection.',
          'Direct ordering handoff so guests can place orders without waiting on hold.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore WhatsApp AI Assistant',
      href: '/axs-lync#whatsapp-automation',
      description: 'See how AXS Lync automates everyday guest enquiries on WhatsApp.',
    },
  },
  {
    slug: 'restaurant-seo-how-to-improve-local-search-visibility',
    title: 'Restaurant SEO: How to Improve Local Search Visibility',
    metaTitle: 'Restaurant SEO & Google Business Visibility in Kolkata | AXS Labs',
    metaDescription:
      'Practical local SEO steps for restaurants in Kolkata to improve Google Maps presence, website structure, and direct discovery.',
    category: 'Local SEO',
    readTime: '6 min read',
    publishedAt: '2026-09-01',
    updatedAt: '2026-09-01',
    excerpt:
      'Before diners read a single review, they search for cuisine, neighbourhood, and openness on Google. Local SEO ensures your own website and Google Business Profile show up accurately.',
    keyTakeaways: [
      'Consistent NAP (Name, Address, Phone) details across web and Google Business Profile build local search trust.',
      'Crawlable HTML digital menus outperform PDF uploads for search discovery.',
      'Structured review workflows and schema markup help search engines understand your dining venue.',
    ],
    sections: [
      {
        heading: 'Why PDF menus hurt local search discovery',
        paragraphs: [
          'Many restaurants upload heavy PDF menus onto their websites. Search engines struggle to parse them cleanly, and mobile visitors dislike pinching and zooming on small screens. Publishing fast, structured HTML menu pages helps both diners and local search visibility.',
        ],
      },
      {
        heading: 'Strengthening your Kolkata local search footprint',
        paragraphs: [
          'Whether diners search for a café in Salt Lake, fine dining in Park Street, or family dining near Ballygunge, search clarity starts with clean technical foundations.',
        ],
        bullets: [
          'Complete Google Business Profile categories, attributes, accurate hours, and direct website links.',
          'Location-aware landing copy and structured JSON-LD metadata.',
          'Consistent review collection at the counter or table through QR/NFC touchpoints.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore Restaurant SEO Services',
      href: '/axs-lync#restaurant-seo',
      description: 'Review how AXS Lync improves local search and Google Business visibility.',
    },
  },
  {
    slug: 'why-customer-retention-matters-for-restaurant-businesses',
    title: 'Why Customer Retention Matters for Restaurant Businesses',
    metaTitle: 'Why Customer Retention Matters for Restaurants | AXS Labs',
    metaDescription:
      'Why systematic retention—rather than occasional festive discounts—builds durable restaurant economics and calmer marketing.',
    category: 'Customer Retention',
    readTime: '5 min read',
    publishedAt: '2026-09-08',
    updatedAt: '2026-09-08',
    excerpt:
      'Busy opening months fade quickly if first-time visitors never come back. Systematic retention is what turns a trending spot into a lasting neighbourhood institution.',
    keyTakeaways: [
      'Hospitality economics rely heavily on repeat dining frequency and word-of-mouth.',
      'Retention should be an ongoing calendar system, not a panic discount during slow weeks.',
      'Combining direct ordering, feedback workflows, and CRM makes retention measurable.',
    ],
    sections: [
      {
        heading: 'The leaky bucket problem in restaurant marketing',
        paragraphs: [
          'Spending advertising budget to bring new guests through the door while failing to follow up afterward wastes acquisition effort. Even a small shift from one-time visitors to regular monthly diners dramatically stabilises weekday revenue.',
        ],
      },
      {
        heading: 'Making retention systematic rather than occasional',
        paragraphs: [
          'Instead of blasting identical discounts to everyone, connected systems let restaurants nurture guests gracefully: thanking first-time direct buyers, checking in on dining feedback, celebrating personal milestones, and gently inviting dormant guests back.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore AXS Studio Growth Engine',
      href: '/axs-studio#overview',
      description: 'See how AXS Studio unites branding, CRM, and retention workflows.',
    },
  },
  {
    slug: 'how-to-build-a-restaurant-digital-ecosystem',
    title: 'How to Build a Restaurant Digital Ecosystem',
    metaTitle: 'How to Build a Connected Restaurant Digital Ecosystem | AXS Labs',
    metaDescription:
      'How websites, direct ordering, WhatsApp, CRM, and existing POS tools connect into one unified restaurant infrastructure.',
    category: 'Digital Transformation',
    readTime: '7 min read',
    publishedAt: '2026-09-15',
    updatedAt: '2026-09-15',
    excerpt:
      'Having five disconnected software tools is not digital transformation. A real ecosystem connects acquisition, ordering, communication, and retention without doubling staff workload.',
    keyTakeaways: [
      'Disconnected websites, ad accounts, and billing tools create manual data silos.',
      'Start by auditing what already works—especially your existing POS—before adding layers.',
      'A connected ecosystem aligns technology (AXS Lync) with customer growth (AXS Studio).',
    ],
    sections: [
      {
        heading: 'Moving past fragmented point solutions',
        paragraphs: [
          'Many restaurants accumulate tools piece by piece: one freelancer builds a static site, another agency runs social media, a separate vendor handles table reservations, and the POS sits isolated at the billing desk. None of those systems talk to each other.',
        ],
      },
      {
        heading: 'The four connected layers of a modern restaurant',
        paragraphs: [
          'A thoughtful digital ecosystem does not force you to rip out working software overnight. Instead, it connects four essential pillars:',
        ],
        bullets: [
          'Direct Revenue Channels: custom website, menu, and owned ordering.',
          'AI & Communication Workflows: WhatsApp assistant and enquiry routing.',
          'CRM & Retention Intelligence: segmented guest data and automated follow-ups.',
          'Operational Alignment: QR/NFC touchpoints and POS/dashboard integration where supported.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore the AXS Labs Ecosystem',
      href: '/#ecosystem',
      description: 'Understand how AXS Labs unites Lync, Studio, and AXSessories.',
    },
  },
  {
    slug: 'understanding-customer-segmentation-for-restaurants',
    title: 'Understanding Customer Segmentation for Restaurants',
    metaTitle: 'Customer Segmentation Guide for Restaurants | AXS Labs',
    metaDescription:
      'How to group diners into New, Returning, High-Value, and Inactive segments to run smarter, lower-noise restaurant campaigns.',
    category: 'Restaurant Marketing',
    readTime: '5 min read',
    publishedAt: '2026-09-22',
    updatedAt: '2026-09-22',
    excerpt:
      'Sending the exact same promotional message to your top VIP regulars and someone who visited once four months ago weakens brand perception. Segmentation solves relevance.',
    keyTakeaways: [
      'Behavioural segments—recency, frequency, and spend—outperform guesswork.',
      'Different segments need distinct tones: welcome notes vs. VIP previews vs. win-back invites.',
      'Focused messaging preserves opt-in trust and protects WhatsApp engagement quality.',
    ],
    sections: [
      {
        heading: 'Seven practical segments every restaurant can use',
        paragraphs: [
          'You do not need complex data science teams to segment guests usefully. Grouping consent-based contacts by clear hospitality milestones immediately clarifies what to say and when.',
        ],
        bullets: [
          'New Customers: warm welcome and gentle introduction to direct ordering.',
          'Returning & Frequent Diners: early access to seasonal menus or chef specials.',
          'High-Value Guests: curated hospitality recognition rather than steep discounting.',
          'Inactive or Declining Cohorts: thoughtful check-ins after 30, 60, or 90 quiet days.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore CRM Segmentation',
      href: '/axs-studio#restaurant-crm',
      description: 'See how AXS Studio segments customers cleanly inside your CRM.',
    },
  },
  {
    slug: 'how-restaurants-can-reduce-dependence-on-third-party-ordering-platforms',
    title: 'How Restaurants Can Reduce Dependence on Third-Party Ordering Platforms',
    metaTitle: 'Reducing Dependence on Third-Party Ordering Apps | AXS Labs',
    metaDescription:
      'A realistic, non-hype roadmap for shifting repeat neighbourhood orders onto owned restaurant websites and WhatsApp channels.',
    category: 'Direct Ordering',
    readTime: '6 min read',
    publishedAt: '2026-09-29',
    updatedAt: '2026-09-29',
    excerpt:
      'Reducing aggregator reliance does not happen by turning off marketplaces tomorrow—it happens by systematically converting repeat diners into direct customers.',
    keyTakeaways: [
      'Keep marketplaces for new-customer discovery while nurturing repeat volume on owned channels.',
      'Educate dine-in and takeaway patrons cleanly using packaging inserts, QR standees, and Google links.',
      'Ensure direct ordering reliability matches or beats third-party ease of use.',
    ],
    sections: [
      {
        heading: 'A pragmatic transition instead of an abrupt cutoff',
        paragraphs: [
          'Completely disconnecting from major discovery apps overnight can hurt visibility for newer outlets. A disciplined strategy treats third-party platforms as top-of-funnel acquisition while building your direct channel as the preferred home for regulars.',
        ],
      },
      {
        heading: 'Five everyday touchpoints that shift repeat behaviour',
        paragraphs: [
          'Consistency across physical and digital moments makes the difference:',
        ],
        bullets: [
          'Link your Google Business Profile ordering button directly to your own ordering website.',
          'Place clean QR/NFC touchpoints at reception and billing counters.',
          'Include polite direct-ordering information inside takeaway bags.',
          'Use WhatsApp AI responses to guide direct enquiries straight to checkout.',
          'Reward repeat direct orders through a simple non-monetary loyalty wallet.',
        ],
      },
    ],
    relatedSolution: {
      label: 'Explore AXS Lync Capabilities',
      href: '/axs-lync',
      description: 'See the full technology stack supporting direct restaurant revenue.',
    },
  },
  {
    slug: 'the-role-of-technology-in-modern-restaurant-operations',
    title: 'The Role of Technology in Modern Restaurant Operations',
    metaTitle: 'Role of Technology in Modern Restaurant Operations | AXS Labs',
    metaDescription:
      'Why restaurant technology succeeds only when it simplifies floor operations, integrates existing tools, and preserves warm hospitality.',
    category: 'Restaurant Technology',
    readTime: '5 min read',
    publishedAt: '2026-10-06',
    updatedAt: '2026-10-06',
    excerpt:
      'Technology should never get between a host and a guest. In modern hospitality, the best infrastructure works quietly behind the scenes so teams stay present on the floor.',
    keyTakeaways: [
      'Software should reduce manual coordination, not create extra screen fatigue for staff.',
      'Integrating with proven existing POS systems prevents disruptive retraining.',
      'Centralised visibility empowers owners across single or multi-outlet operations.',
    ],
    sections: [
      {
        heading: 'Simplifying operations rather than adding complexity',
        paragraphs: [
          'Too many software dashboards overwhelm busy kitchen and floor teams. Purpose-built restaurant technology focuses on removing repetitive friction: routing online orders cleanly, keeping menus synced, logging guest enquiries, and surfacing clear daily summaries.',
        ],
      },
      {
        heading: 'Working alongside existing infrastructure',
        paragraphs: [
          'Whenever a restaurant already relies on an established POS or accounting workflow, the smartest step is integration wherever APIs and permissions permit—connecting digital ordering, reservations, and CRM intelligence without forcing unnecessary upheaval.',
        ],
      },
    ],
    relatedSolution: {
      label: 'See How AXS Labs Works',
      href: '/about',
      description: 'Read about our philosophy and practical approach to restaurant technology.',
    },
  },
];
