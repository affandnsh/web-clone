export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FAQItem[] = [
  {
    id: 'home-1',
    question: 'What does AXS Labs do?',
    answer:
      'AXS Labs is a restaurant digital infrastructure partner based in Kolkata. We design, build, and connect custom restaurant websites, direct ordering workflows, WhatsApp AI communication, CRM intelligence, performance marketing, and optional operational tools so restaurants can strengthen direct customer relationships.',
  },
  {
    id: 'home-2',
    question: 'Who does AXS Labs work with?',
    answer:
      'We work with independent restaurants, fine-dining venues, family-owned hospitality businesses, cafés, casual dining outlets, cloud kitchens, and multi-outlet restaurant brands across Kolkata and India.',
  },
  {
    id: 'home-3',
    question: 'How do AXS Lync and AXS Studio differ?',
    answer:
      'AXS Lync handles the technology and operational infrastructure—custom websites, direct ordering, digital menus, WhatsApp AI assistants, QR/NFC table experiences, optional POS/KOT modules, and system integrations. AXS Studio handles brand identity, creative production, digital advertising, CRM segmentation, and retention campaigns. Together, they function as one connected ecosystem.',
  },
  {
    id: 'home-4',
    question: 'Do we have to replace our existing restaurant POS software?',
    answer:
      'No. Our philosophy is to integrate with existing systems wherever practical rather than forcing unnecessary replacements. POS and billing capabilities are available as optional modules within AXS Lync, or we can plan integrations alongside supported billing environments such as PetPooja, Posist, or Zoho POS based on each deployment scope.',
  },
  {
    id: 'home-5',
    question: 'How do these services work together as one ecosystem?',
    answer:
      'When a guest discovers your restaurant through AXS Studio campaigns or local SEO, orders directly on an AXS Lync website or QR menu, or enquires on WhatsApp, their consent-based interaction data flows into your centralised CRM. From there, automated retention, loyalty, and win-back journeys encourage repeat visits without starting from scratch every month.',
  },
  {
    id: 'home-6',
    question: 'What does the implementation and onboarding process look like?',
    answer:
      'Every engagement follows a clear four-stage path: understanding your current setup and operational challenges, building the customised technology or brand foundation, connecting ordering, WhatsApp, and CRM workflows, and ongoing optimisation based on real usage.',
  },
  {
    id: 'home-7',
    question: 'How is pricing structured for custom requirements?',
    answer:
      'Because single-outlet cafés and multi-outlet restaurant groups have different scopes, implementations are tailored around selected modules and integration complexity. Implementation engagements follow a 50% advance and 50% upon delivery structure, with optional ongoing maintenance and separately agreed third-party ad budgets.',
  },
  {
    id: 'home-8',
    question: 'What kind of ongoing support and maintenance is included?',
    answer:
      'We provide ongoing technical maintenance, workflow monitoring, menu and campaign updates, and strategic iteration through dedicated support channels so your systems stay reliable as your restaurant grows.',
  },
];

export const LYNC_FAQS: FAQItem[] = [
  {
    id: 'lync-1',
    question: 'How are AXS Lync restaurant websites and direct ordering systems built?',
    answer:
      'We build fast, mobile-first custom websites tailored to your brand rather than generic templates. Direct ordering is integrated directly into the site so guests can browse categories, customise dishes, and complete payments routed directly to your designated gateway or bank account.',
  },
  {
    id: 'lync-2',
    question: 'What do your digital menus and QR/NFC experiences support?',
    answer:
      'Guests can scan a QR code or tap an NFC standee to open an interactive, responsive menu with dietary markers, chef highlights, instant category filtering, and optional table-level ordering or reservation requests—without installing any app.',
  },
  {
    id: 'lync-3',
    question: 'What can the WhatsApp AI assistant handle automatically?',
    answer:
      'The WhatsApp AI assistant can answer frequent guest queries about timings, locations, menu items, and allergens, share direct ordering or reservation links, and route complex requests smoothly to your staff—subject to Meta and WhatsApp Business API terms.',
  },
  {
    id: 'lync-4',
    question: 'Is the AXS Lync POS & KOT capability mandatory?',
    answer:
      'No. Restaurant POS, billing, kitchen order tickets (KOT), kitchen display views, and table management are available as optional capabilities for restaurants that need them, alongside standard GST configuration responsibilities reviewed with your tax professional.',
  },
  {
    id: 'lync-5',
    question: 'Can AXS Lync integrate with PetPooja, Posist, or Zoho POS?',
    answer:
      'AXS Lync is architected to work alongside existing systems wherever supported APIs and account permissions permit. Integration scope for environments such as PetPooja, Posist, Zoho POS, payment gateways, and WhatsApp Business is verified during requirement analysis for each deployment.',
  },
  {
    id: 'lync-6',
    question: 'What is visible inside the centralised dashboard?',
    answer:
      'Depending on your selected modules, the centralised dashboard brings together direct orders, customer profiles, menu management, campaign summaries, table reservations, operational reports, analytics, activity logs, and automation status in one structured view.',
  },
  {
    id: 'lync-7',
    question: 'Who owns the customer data and business information?',
    answer:
      'Your restaurant retains ownership of its restaurant-specific business information and customer records, subject to applicable data protection laws and guest consent. AXS Labs retains intellectual property over its underlying software architecture and automation code.',
  },
  {
    id: 'lync-8',
    question: 'How does setup, testing, and ongoing maintenance work?',
    answer:
      'After requirement analysis and system planning, we configure and test ordering flows, payment routing, and notifications before deployment. Ongoing maintenance covers updates, monitoring, and technical support under your service agreement.',
  },
];

export const STUDIO_FAQS: FAQItem[] = [
  {
    id: 'studio-1',
    question: 'What makes AXS Studio different from a general marketing agency?',
    answer:
      'AXS Studio works exclusively around hospitality and restaurant economics. Instead of treating social posts or ads in isolation, every creative asset and campaign connects directly to your ordering site, WhatsApp workflows, and restaurant CRM.',
  },
  {
    id: 'studio-2',
    question: 'What is included in social media management and content production?',
    answer:
      'Services cover visual identity systems, creative direction, menu and promotional design, social media content calendars, short-form multimedia and video direction, and campaign concepts tailored to your dining atmosphere.',
  },
  {
    id: 'studio-3',
    question: 'How do you manage Meta and Google advertising?',
    answer:
      'We structure location-aware Meta and Google ad campaigns aimed at local discovery, table bookings, seasonal promotions, and direct ordering traffic, paired with conversion tracking where technically supported.',
  },
  {
    id: 'studio-4',
    question: 'How does the restaurant CRM and customer segmentation work?',
    answer:
      'Guest interactions from direct orders, reservations, and opt-in campaigns are organised into actionable segments—such as new guests, returning diners, frequent visitors, high-value customers, inactive contacts, and declining-frequency cohorts.',
  },
  {
    id: 'studio-5',
    question: 'What are win-back and retention automation campaigns?',
    answer:
      'Using configurable inactivity thresholds (for example 30, 60, or 90 days) and consent-based celebration dates such as birthdays or anniversaries, AXS Studio creates automated follow-ups, drip journeys, and targeted offers to re-engage guests.',
  },
  {
    id: 'studio-6',
    question: 'What metrics do customer analytics and reporting track?',
    answer:
      'Dashboards track order recency, visit frequency, average order value, repeat patterns, campaign engagement, and estimated customer lifetime trends where sufficient order history exists—clearly noting attribution boundaries across offline and online visits.',
  },
  {
    id: 'studio-7',
    question: 'Are ad budgets, printing, or influencer fees included in retainers?',
    answer:
      'No. Advertising spend on Meta or Google, physical printing for offline campaigns, influencer fees, WhatsApp conversation charges, and third-party media expenses are agreed separately and paid directly or billed transparently as approved external costs.',
  },
  {
    id: 'studio-8',
    question: 'Does AXS Studio guarantee specific sales or footfall increases?',
    answer:
      'No. We focus on building disciplined branding, targeted reach, and systematic retention infrastructure. Actual business results depend on hospitality quality, pricing, location, market conditions, and customer response, so we never make guaranteed revenue claims.',
  },
];

export const AXSESSORIES_FAQS: FAQItem[] = [
  {
    id: 'axsessories-1',
    question: 'What are the AXSessories Artisan, Xeno, and Sculpt standees?',
    answer:
      'Artisan, Xeno, and Sculpt are physical QR and NFC-enabled tabletop standee designs created to connect real-world counters, tables, and reception desks directly to a business’s chosen digital destination.',
  },
  {
    id: 'axsessories-2',
    question: 'How do QR and NFC work together on each standee?',
    answer:
      'Each standee pairs a crisp scannable QR code with a built-in NFC chip. Visitors can either tap an NFC-capable smartphone near the standee or point their camera at the QR code to open the configured destination immediately.',
  },
  {
    id: 'axsessories-3',
    question: 'Which types of businesses can use AXSessories?',
    answer:
      'AXSessories is designed for customer-facing physical spaces including salons, parlours, gyms, boutiques, clinics, retail stores, and restaurants where a quick table or counter interaction helps capture reviews or share catalogues.',
  },
  {
    id: 'axsessories-4',
    question: 'What destinations can customers open through the standees?',
    answer:
      'Standees can direct customers to Google Reviews, Instagram profiles, WhatsApp chats, digital menus or service catalogues, Google Maps directions, active offers and promotions, or a custom landing link.',
  },
  {
    id: 'axsessories-5',
    question: 'Do customers need to download a mobile app to scan or tap?',
    answer:
      'No app installation is required. Modern iOS and Android smartphones read standard QR codes via the native camera and open NFC links directly in the device browser.',
  },
  {
    id: 'axsessories-6',
    question: 'Can standees be customised with our brand identity?',
    answer:
      'Yes. Standees can be tailored with your brand name, logo placement, and destination configuration so they blend naturally with your interior counter or table aesthetic.',
  },
  {
    id: 'axsessories-7',
    question: 'How do setup, delivery, pricing enquiries, and link updates work?',
    answer:
      'Reach out via our enquiry form or enterprise WhatsApp to discuss standee quantities, design selection, custom branding, delivery timelines, and destination management options.',
  },
];
