export interface NavDestination {
  id: string;
  label: string;
  href: string;
  status: 'active' | 'future';
  sectionTarget?: string;
  subtitle: string;
}

export const SIDE_NAV_ITEMS: NavDestination[] = [
  {
    id: 'home',
    label: 'Home',
    href: '#hero',
    status: 'active',
    sectionTarget: '#hero',
    subtitle: 'Digital infrastructure & growth overview',
  },
  {
    id: 'about',
    label: 'About Us',
    href: '#who-we-are',
    status: 'future',
    sectionTarget: '#who-we-are',
    subtitle: 'Dedicated page in Phase 2 · Preview on homepage',
  },
  {
    id: 'lync',
    label: 'AXS Lync',
    href: '#ecosystem',
    status: 'future',
    sectionTarget: '#ecosystem',
    subtitle: 'Technology & infrastructure · Phase 2 page',
  },
  {
    id: 'studio',
    label: 'AXS Studio',
    href: '#ecosystem',
    status: 'future',
    sectionTarget: '#ecosystem',
    subtitle: 'Creative, content & growth · Phase 2 page',
  },
  {
    id: 'axsessories',
    label: 'AXSessories',
    href: '#ecosystem',
    status: 'future',
    sectionTarget: '#ecosystem',
    subtitle: 'QR & NFC physical touchpoints · Phase 2 page',
  },
  {
    id: 'insights',
    label: 'Insights',
    href: '#insights-preview',
    status: 'future',
    subtitle: 'Editorial research & guides · Coming in Phase 2',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '#final-cta',
    status: 'future',
    sectionTarget: '#final-cta',
    subtitle: 'Book a consultation · Dedicated page in Phase 2',
  },
];

export const BOTTOM_CAPSULE_ITEMS = [
  {
    id: 'lync',
    label: 'AXS Lync',
    tag: 'Infrastructure',
    target: '#ecosystem',
  },
  {
    id: 'studio',
    label: 'AXS Studio',
    tag: 'Presence',
    target: '#ecosystem',
  },
  {
    id: 'axsessories',
    label: 'AXSessories',
    tag: 'Touchpoints',
    target: '#ecosystem',
  },
] as const;

export const HOMEPAGE_COPY = {
  coreMessage:
    "We don't just build digital solutions. We build, implement and manage the infrastructure that helps businesses operate smarter, connect better and grow.",

  hero: {
    brandIdentifier: 'AXS LABS • KOLKATA',
    headline: 'Beyond Digital. Built for Growth.',
    supportingText:
      'We partner with restaurants to architect, implement and manage the digital infrastructure behind smarter operations, stronger customer relationships and sustainable growth.',
    secondaryLine: 'Your extended digital growth and technology team.',
    primaryCta: "Let's Talk About Your Business",
    secondaryCta: 'Explore Our Ecosystem',
  },

  whoWeAre: {
    eyebrow: 'WHO WE ARE',
    trustStrip: [
      'Zero Aggregator Dependency',
      'Managed Implementation',
      'WhatsApp & AI Automation',
      'First-Party Guest Ownership',
    ],
    headline: 'We Build More Than Digital Products. We Build Partnerships.',
    paragraphs: [
      'AXS Labs was built around a simple belief: technology should do more than exist in a business. It should actively make the business better.',
      'We work alongside restaurants as their digital infrastructure and growth partner — understanding their operations, designing the right systems, implementing them and managing their digital ecosystem over time.',
      'From the first architecture decision to ongoing optimisation, we take responsibility for the agreed digital work so our clients can focus on what they do best.',
    ],
    distinctions: [
      'Technology Partner & Infrastructure Architect',
      'End-to-End Implementation & Integration',
      'Ongoing Management & Continuous Optimisation',
    ],
  },

  industryShift: {
    eyebrow: 'THE CHANGING RESTAURANT INDUSTRY',
    headline: 'The Way Restaurants Grow Is Changing.',
    paragraphs: [
      "Today's restaurant experience extends far beyond the dining table.",
      'Customers discover restaurants online, explore menus digitally, place orders through multiple channels and expect personalised experiences.',
      'Behind the scenes, restaurants must manage technology, customer communication, ordering, operations and digital visibility — often across disconnected platforms.',
      'The opportunity is no longer simply to be online. It is to build a connected digital foundation that works together.',
    ],
    nodes: [
      {
        id: 'discovery',
        title: 'Customer Discovery',
        detail: 'Search visibility, local maps, social presence and first impressions before a guest ever walks in.',
      },
      {
        id: 'menus',
        title: 'Digital Menus',
        detail: 'Structured, accessible menus built for smartphones, tabletop QR/NFC scans and direct ordering.',
      },
      {
        id: 'ordering',
        title: 'Direct Ordering',
        detail: 'Owned takeaway, delivery and table ordering routed directly to your business without friction.',
      },
      {
        id: 'relationships',
        title: 'Customer Relationships',
        detail: 'Consent-based CRM records, WhatsApp communication and systematic repeat engagement.',
      },
      {
        id: 'operations',
        title: 'Restaurant Operations',
        detail: 'Coordinated workflows connecting storefront requests with existing POS and kitchen routines.',
      },
      {
        id: 'intelligence',
        title: 'Business Intelligence',
        detail: 'Clearer operational logs, customer patterns and insights that support better decisions.',
      },
    ],
  },

  infrastructureMatters: {
    eyebrow: 'WHY DIGITAL INFRASTRUCTURE MATTERS',
    headline: 'A Strong Restaurant Deserves a Stronger Digital Foundation.',
    paragraphs: [
      "A restaurant's digital presence should not be limited to a website or a listing on a third-party platform.",
      'Its systems should work together — helping the business reach customers, manage interactions, encourage direct relationships, streamline workflows and make better-informed decisions.',
      'That is where digital infrastructure becomes essential.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Own Your Customer Relationships',
        description:
          'Build stronger direct connections instead of depending entirely on third-party platforms.',
      },
      {
        number: '02',
        title: 'Connect Your Systems',
        description:
          'Bring ordering, customer data, communication and operations into a more coordinated ecosystem.',
      },
      {
        number: '03',
        title: 'Automate the Repetitive',
        description:
          'Reduce manual work through thoughtful automation and integrated workflows.',
      },
      {
        number: '04',
        title: 'Build for Long-Term Growth',
        description:
          'Establish a digital foundation that can evolve with the business.',
      },
    ],
  },

  philosophy: {
    eyebrow: 'OUR PHILOSOPHY',
    headline: 'Technology Should Work for Your Business. Not the Other Way Around.',
    paragraphs: [
      'We believe the best technology is the technology that makes everyday business easier.',
      'It should fit existing operations, connect the right systems, simplify repetitive tasks and create better experiences for customers and teams.',
      "We don't believe in adding technology just for the sake of having more technology.",
      'We believe in building what the business actually needs, implementing it properly and making sure it continues to deliver value.',
    ],
  },

  ecosystem: {
    eyebrow: 'THE AXS ECOSYSTEM',
    headline: 'One Brand. A Connected Digital Ecosystem.',
    supportingText:
      'Different capabilities, one commitment: helping businesses build stronger digital foundations.',
    entities: [
      {
        id: 'lync',
        name: 'AXS Lync',
        href: '/axs-lync',
        badge: 'Technology & Automation',
        positioning: 'Technology, Automation & Digital Infrastructure.',
        description:
          'Building and managing the digital systems that power modern restaurant operations — from websites and direct ordering to CRM, integrations, automation and business technology.',
        scope: [
          'Websites & Direct Ordering',
          'WhatsApp AI & Automation',
          'CRM & POS Integrations',
        ],
      },
      {
        id: 'studio',
        name: 'AXS Studio',
        href: '/axs-studio',
        badge: 'Creative & Presence',
        positioning: 'Creative, Content & Digital Presence.',
        description:
          'Supporting brand communication, creative execution and digital presence through strategic content, social media, SEO and digital campaigns.',
        scope: [
          'Brand Storytelling & Content',
          'Social Media & Campaigns',
          'SEO & Local Visibility',
        ],
      },
      {
        id: 'axsessories',
        name: 'AXSessories',
        href: '/axsessories',
        badge: 'Physical Touchpoints',
        positioning: 'Physical Touchpoints. Digital Connections.',
        description:
          'Thoughtfully designed QR and NFC-enabled products that connect customers with digital experiences, reviews, social platforms and business information.',
        scope: [
          'QR & NFC Standees',
          'Review & Social Routing',
          'In-Venue Digital Bridges',
        ],
      },
    ],
  },

  capabilities: {
    eyebrow: 'WHAT WE BUILD',
    headline: 'Everything Your Digital Ecosystem Needs to Work Together.',
    supportingText:
      'From infrastructure and implementation to continuous management, we bring the essential digital capabilities of a restaurant together.',
    items: [
      {
        code: '01',
        title: 'Website Architecture & Development',
        detail: 'Fast, responsive, brand-aligned restaurant websites built as your owned digital home.',
        group: 'Foundation',
      },
      {
        code: '02',
        title: 'Direct Ordering Infrastructure',
        detail: 'Commission-free direct ordering workflows integrated cleanly with your payment gateway.',
        group: 'Commerce',
      },
      {
        code: '03',
        title: 'Digital Menus & QR Ordering',
        detail: 'Structured, filterable mobile menus and tabletop QR/NFC ordering without app friction.',
        group: 'Dining',
      },
      {
        code: '04',
        title: 'Restaurant CRM & Customer Retention',
        detail: 'Centralised guest profiles, segmentation and consent-based repeat engagement journeys.',
        group: 'Relationships',
      },
      {
        code: '05',
        title: 'WhatsApp Automation & AI Assistants',
        detail: 'Always-on conversational support for menu enquiries, reservations and order links.',
        group: 'Automation',
      },
      {
        code: '06',
        title: 'POS & Business System Integration',
        detail: 'Thoughtful connections alongside existing POS and operational tools wherever supported.',
        group: 'Operations',
      },
      {
        code: '07',
        title: 'Search Engine Optimisation',
        detail: 'Structured technical SEO and local relevance so diners find your brand directly.',
        group: 'Discovery',
      },
      {
        code: '08',
        title: 'Google Business Profile Management',
        detail: 'Accurate listings, menus, direct links and ongoing profile stewardship on Google Maps.',
        group: 'Discovery',
      },
      {
        code: '09',
        title: 'Digital Marketing & Brand Presence',
        detail: 'Cohesive social media, creative direction and targeted local campaigns tied to your goals.',
        group: 'Presence',
      },
      {
        code: '10',
        title: 'Analytics & Business Insights',
        detail: 'Clear operational activity logs, guest trends and ordering intelligence in one place.',
        group: 'Intelligence',
      },
    ],
  },

  experience: {
    eyebrow: 'INSIDE THE AXS EXPERIENCE',
    headline: 'Connected Systems. One Clearer View.',
    paragraphs: [
      'Digital infrastructure works best when the essential parts of a business are connected.',
      'AXS Labs designs and implements integrated digital experiences that help restaurants manage their online presence, customer interactions, ordering workflows and business information more efficiently.',
    ],
  },

  whyAxs: {
    eyebrow: 'WHY AXS LABS',
    headline: 'Not Just a Technology Vendor. A Partner That Stays.',
    intro: [
      "Most businesses don't need another disconnected tool. They need someone who understands how those tools should work together — and takes responsibility for implementing and managing them.",
      "That's how we approach every engagement.",
    ],
    pillars: [
      {
        number: '01',
        title: 'Partnership-First Approach',
        description:
          'We work alongside your business rather than simply delivering a product.',
      },
      {
        number: '02',
        title: 'Built Around Your Operations',
        description:
          'Solutions are designed around your requirements and existing workflows.',
      },
      {
        number: '03',
        title: 'Implementation Included',
        description:
          'We take responsibility for agreed setup, integration and deployment.',
      },
      {
        number: '04',
        title: 'Continuous Management',
        description:
          'We provide ongoing maintenance, support and optimisation as agreed.',
      },
      {
        number: '05',
        title: 'Connected Thinking',
        description:
          'We look at the broader digital ecosystem rather than isolated tools.',
      },
      {
        number: '06',
        title: 'One Extended Digital Team',
        description:
          'We become an extension of your business for the digital responsibilities entrusted to us.',
      },
    ],
    segments: [
      'Cafés & Bakeries',
      'Fine Dining',
      'QSRs & Fast Casual',
      'Cloud Kitchens',
      'Multi-Outlet Hospitality Groups',
    ],
  },

  process: {
    eyebrow: 'HOW WE WORK',
    headline: 'From Understanding to Implementation. And Beyond.',
    stages: [
      {
        step: '01',
        label: 'DISCOVER',
        description:
          'Understand the restaurant, its operations, requirements, current systems and growth objectives.',
      },
      {
        step: '02',
        label: 'ARCHITECT',
        description:
          'Design the appropriate digital infrastructure and determine how the necessary components should work together.',
      },
      {
        step: '03',
        label: 'IMPLEMENT',
        description:
          'Build, integrate, configure, test and deploy the agreed solutions.',
      },
      {
        step: '04',
        label: 'MANAGE & EVOLVE',
        description:
          'Provide ongoing maintenance, management and continuous improvements within the agreed scope.',
      },
    ],
  },

  faq: {
    eyebrow: 'QUESTIONS WORTH ANSWERING',
    headline: 'Questions Worth Answering.',
    items: [
      {
        id: 'faq-1',
        question: 'What exactly does AXS Labs do?',
        answer:
          'AXS Labs is a digital infrastructure and growth partner for restaurants. We build, implement, integrate and manage digital systems covering websites, direct ordering, CRM, automation, integrations and digital presence.',
      },
      {
        id: 'faq-2',
        question: 'Are you a SaaS platform?',
        answer:
          'No. Our primary model is a managed B2B service partnership. We work with businesses to implement and manage their agreed digital infrastructure rather than simply providing a self-service software subscription.',
      },
      {
        id: 'faq-3',
        question: 'Do you only build websites?',
        answer:
          'No. Websites are only one part of the broader ecosystem. We also work on ordering infrastructure, automation, customer management, integrations and digital growth.',
      },
      {
        id: 'faq-4',
        question: 'Do you manage the systems after implementation?',
        answer:
          'Yes. Ongoing maintenance, support and management can be included according to the agreed engagement and service scope.',
      },
      {
        id: 'faq-5',
        question: 'Can you integrate with our existing POS?',
        answer:
          'We assess existing systems and explore suitable integrations wherever technically supported. We aim to complement existing infrastructure rather than replace it unnecessarily.',
      },
      {
        id: 'faq-6',
        question: 'Do we need to change our existing operations?',
        answer:
          'Not necessarily. We first understand your current workflows and design solutions around the business wherever possible.',
      },
      {
        id: 'faq-7',
        question: 'How does the engagement begin?',
        answer:
          'We start with a conversation to understand your requirements, followed by a proposed scope, implementation plan and commercial agreement.',
      },
      {
        id: 'faq-8',
        question: 'Do you guarantee a specific increase in revenue?',
        answer:
          'No fixed revenue outcome is guaranteed. Results depend on multiple business and operational factors. Our focus is on building and managing the agreed digital infrastructure and growth initiatives.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'LET’S WORK TOGETHER',
    headline: 'Your Business Deserves More Than Disconnected Digital Tools.',
    supportingText:
      "Let's build a digital ecosystem that works together — designed around your business, implemented with care and managed with a long-term perspective.",
    primaryCta: 'Start a Conversation',
    secondaryCta: 'Explore AXS Labs',
  },

  footerDescription:
    'AXS Labs is a digital infrastructure and growth partner helping restaurants build, manage and evolve their digital ecosystems.',
};

export interface LegalDocumentClause {
  heading: string;
  body: string;
}

export interface LegalFolderItem {
  id: 'terms' | 'privacy';
  tabNumber: string;
  label: string;
  title: string;
  description: string;
  subtitle: string;
  clauses: LegalDocumentClause[];
}

export const HOMEPAGE_LEGAL_FOLDERS: LegalFolderItem[] = [
  {
    id: 'terms',
    tabNumber: 'FOLDER 01',
    label: 'TERMS & CONDITIONS',
    title: 'Terms & Conditions',
    description: 'Engagement terms, responsibilities and service conditions.',
    subtitle: 'Commercial & Operational Governance · AXS Labs',
    clauses: [
      {
        heading: '1. Services',
        body: 'AXS Labs provides digital infrastructure, website development, software implementation, integrations, automation, maintenance and other agreed digital services as specified in the project proposal or service agreement.',
      },
      {
        heading: '2. Payments',
        body: 'Unless otherwise agreed in writing, 50% of the implementation fee is payable upon agreement and 50% upon delivery. Recurring service fees are payable according to the agreed billing cycle.',
      },
      {
        heading: '3. Custom Work & Refunds',
        body: 'Custom development and implementation work is undertaken specifically for the client. Payments for completed work, committed resources and customised deliverables are non-refundable, except where required by applicable law or expressly agreed in writing.',
      },
      {
        heading: '4. Client Responsibilities',
        body: 'Clients remain responsible for their business operations, employees, products, pricing, food quality, order fulfilment, delivery, customer service, refunds, reservations and commercial commitments.',
      },
      {
        heading: '5. Billing, GST & Compliance',
        body: 'The client is responsible for the accuracy and legality of its invoices, GST rates, tax calculations, HSN/SAC classification, accounting, statutory filings and business records. AXS Labs is not responsible for false entries, skipped or unrecorded bills, incorrect declarations or client-side statutory non-compliance.',
      },
      {
        heading: '6. Third-Party Services',
        body: 'Third-party platforms, APIs, payment providers, hosting services and integrations are subject to their own terms, availability, pricing and limitations. AXS Labs is not responsible for third-party outages or changes outside its control.',
      },
      {
        heading: '7. Ownership & Access',
        body: 'Ownership, licensing, access and transfer of custom deliverables, source code, accounts and third-party assets will follow the applicable project agreement. Clients remain responsible for maintaining accurate business information and authorised account access.',
      },
      {
        heading: '8. Limitation of Liability',
        body: 'AXS Labs is responsible for the services expressly agreed in writing. It does not guarantee specific sales, revenue, rankings or business outcomes. To the extent permitted by law, AXS Labs is not liable for indirect losses or losses arising from client operations or third-party services.',
      },
      {
        heading: '9. Acceptable Use',
        body: 'Clients must use all supplied systems lawfully and must not use them for fraudulent, misleading, unauthorised or unlawful activities.',
      },
      {
        heading: '10. Agreement',
        body: 'Engaging AXS Labs constitutes acceptance of the applicable proposal, service agreement and these terms, subject to applicable law.',
      },
    ],
  },
  {
    id: 'privacy',
    tabNumber: 'FOLDER 02',
    label: 'PRIVACY POLICY',
    title: 'Privacy Policy',
    description: 'How information is collected, used and protected.',
    subtitle: 'Data Stewardship & Protection · AXS Labs',
    clauses: [
      {
        heading: '1. Information We Collect',
        body: 'We may collect contact details, business information, account information, project requirements and technical information necessary to provide our services.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Information is used to communicate with clients, deliver and maintain services, manage projects, provide support and improve system performance.',
      },
      {
        heading: '3. Data Access',
        body: 'AXS Labs accesses client and customer information only as reasonably necessary to provide the agreed services, maintain integrations and operate the implemented systems.',
      },
      {
        heading: '4. Data Protection',
        body: 'We take reasonable technical and organisational measures to protect information against unauthorised access, alteration, disclosure or loss.',
      },
      {
        heading: '5. Third-Party Services',
        body: 'Some services may rely on third-party hosting providers, APIs, communication platforms and integrations. Their own privacy policies and terms may also apply.',
      },
      {
        heading: '6. Data Sharing',
        body: 'We do not sell personal information. Information may be shared with authorised service providers where necessary for service delivery or where legally required.',
      },
      {
        heading: '7. Data Retention',
        body: 'Information is retained for as long as reasonably necessary for service delivery, contractual obligations, legal compliance and legitimate business purposes.',
      },
      {
        heading: '8. Client Responsibilities',
        body: 'Clients are responsible for obtaining appropriate permissions and lawful consent for the customer information they collect and process through their business systems.',
      },
      {
        heading: '9. Updates & Contact',
        body: 'This policy may be updated when our services or legal requirements change. Clients may contact AXS Labs through the official contact channels for privacy-related enquiries.',
      },
    ],
  },
];
