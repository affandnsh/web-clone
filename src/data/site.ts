export const SITE = {
  name: 'AXS Labs',
  domain: 'https://axslabs.in',
  shortTagline:
    'Restaurant digital infrastructure, intelligent automation and customer growth solutions.',
  positioning: 'AXS Labs — The Digital Infrastructure Partner for Restaurants.',
  supportingStatement:
    'Building smarter restaurant businesses through connected technology, intelligent automation and customer-centric growth.',
  mission:
    'To empower restaurants with the technology, automation and digital infrastructure required to operate more efficiently, build stronger customer relationships and grow independently.',
  vision:
    'To become a trusted digital infrastructure partner for restaurants, connecting their customer acquisition, retention, ordering and operational systems through one intelligent ecosystem.',
  philosophy: [
    'Restaurants should have greater ownership of their customer relationships.',
    'Digital technology should simplify operations, not complicate them.',
    'Customer retention should be systematic rather than occasional.',
    'Restaurants should have access to useful customer data.',
    'Existing systems should be integrated wherever practical instead of unnecessarily replaced.',
    'Marketing, operations and technology should work together.',
    'Every solution should serve a measurable business purpose.',
  ],
  targetAudience: [
    'Independent restaurants',
    'Fine-dining establishments',
    'Family-owned restaurant businesses',
    'Cafés and casual dining establishments',
    'Multi-outlet restaurant businesses',
    'Cloud kitchens',
    'Growing restaurant brands',
  ],
  contact: {
    founderName: 'Affan Danish',
    founderPhoneDisplay: '+91 91230 04152',
    founderPhoneRaw: '9123004152',
    teamPhoneDisplay: '+91 70039 51988',
    teamPhoneRaw: '7003951988',
    whatsappUrl: 'https://wa.me/917003951988',
    telTeamUrl: 'tel:+917003951988',
    telFounderUrl: 'tel:+919123004152',
    emailPrimary: 'contact.axslabs@gmail.com',
    emailSecondary: 'axs.labs28@gmail.com',
    mailtoUrl: 'mailto:contact.axslabs@gmail.com',
    address: '14/1, Mofidul Islam Lane, Kolkata, West Bengal, India',
    instagramHandle: '@axs_labs',
    instagramUrl: 'https://instagram.com/axs_labs',
    facebookHandle: '@axs_labs',
    facebookUrl: 'https://facebook.com/axs_labs',
  },
  legalEffectiveDate: '28.07.2026',
} as const;

export interface DirectoryAnchor {
  label: string;
  href: string;
}

export interface DirectoryRoute {
  title: string;
  href: string;
  badge?: string;
  description: string;
  anchors?: DirectoryAnchor[];
}

export const DIRECTORY_ROUTES: DirectoryRoute[] = [
  {
    title: 'Home',
    href: '/',
    description: 'Connected restaurant digital infrastructure overview.',
    anchors: [
      { label: 'Overview', href: '/#hero' },
      { label: 'Impact Index', href: '/#impact-index' },
      { label: 'Four Pillars', href: '/#four-pillars' },
      { label: 'Our Ecosystem', href: '/#ecosystem' },
      { label: 'How We Work', href: '/#how-we-work' },
      { label: 'Why AXS Labs', href: '/#why-axs-labs' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'AXS Lync',
    href: '/lync',
    badge: 'Technology & Automation',
    description: 'Websites, direct ordering, WhatsApp AI, POS & integrations.',
    anchors: [
      { label: 'Overview', href: '/lync#overview' },
      { label: 'Technology Services', href: '/lync#services' },
      { label: 'Restaurant Websites', href: '/lync#restaurant-websites' },
      { label: 'Direct Ordering', href: '/lync#direct-ordering' },
      { label: 'WhatsApp AI Assistant', href: '/lync#whatsapp-automation' },
      { label: 'Central Dashboard', href: '/lync#central-dashboard' },
      { label: 'Integrations', href: '/lync#integrations' },
      { label: 'FAQ', href: '/lync#faq' },
    ],
  },
  {
    title: 'AXS Studio',
    href: '/studio',
    badge: 'Marketing & Growth',
    description: 'Branding, performance marketing, CRM & retention automation.',
    anchors: [
      { label: 'Overview', href: '/studio#overview' },
      { label: 'Branding & Creative', href: '/studio#branding' },
      { label: 'Performance Marketing', href: '/studio#performance-marketing' },
      { label: 'CRM & Intelligence', href: '/studio#restaurant-crm' },
      { label: 'Retention & Win-Back', href: '/studio#customer-retention' },
      { label: 'Promotional Campaigns', href: '/studio#promotional-campaigns' },
      { label: 'Marketing Analytics', href: '/studio#marketing-analytics' },
      { label: 'FAQ', href: '/studio#faq' },
    ],
  },
  {
    title: 'AXSessories',
    href: '/axsessories',
    badge: 'QR / NFC Standees',
    description: 'Physical Artisan, Xeno & Sculpt tabletop digital touchpoints.',
    anchors: [
      { label: 'Product Collection', href: '/axsessories#collection' },
      { label: 'Customer Touchpoints', href: '/axsessories#destinations' },
      { label: 'How It Works', href: '/axsessories#how-it-works' },
      { label: 'Plans & Enquiry', href: '/axsessories#pricing' },
      { label: 'FAQ', href: '/axsessories#faq' },
    ],
  },
  {
    title: 'About Us',
    href: '/about',
    description: 'Our story, mission, vision, and engineering principles.',
    anchors: [
      { label: 'Our Story', href: '/about#story' },
      { label: 'Mission & Vision', href: '/about#mission-vision' },
      { label: 'Our Approach', href: '/about#approach' },
      { label: 'Ecosystem Gallery', href: '/about#ecosystem-gallery' },
    ],
  },
  {
    title: 'Insights',
    href: '/insights',
    description: 'Practical perspectives on restaurant tech, CRM & direct growth.',
  },
  {
    title: 'Pricing',
    href: '/pricing',
    description: 'Modular engagement plans across Lync, Studio & AXSessories.',
  },
  {
    title: 'Contact',
    href: '/contact',
    description: 'Discuss your restaurant goals with the Kolkata team.',
  },
  {
    title: 'Terms & Conditions',
    href: '/terms-and-conditions',
    description: 'Commercial terms, refunds, acceptable use & legal policies.',
  },
  {
    title: 'Privacy Policy',
    href: '/privacy-policy',
    description: 'Data protection, ownership, and enquiry data handling.',
  },
  {
    title: 'Cookie Policy',
    href: '/cookie-policy',
    description: 'Cookie categories and interactive consent preferences.',
  },
  {
    title: 'Disclaimer',
    href: '/disclaimer',
    description: 'Independent provider scope, liability, and IP notice.',
  },
];

export const BOTTOM_BAR_ITEMS = [
  { label: 'AXSessories', href: '/axsessories', iconName: 'Nfc' as const },
  { label: 'AXS Studio', href: '/studio', iconName: 'Sparkles' as const },
  { label: 'Home', href: '/', iconName: 'Home' as const },
  { label: 'AXS Lync', href: '/lync', iconName: 'Cpu' as const },
  { label: 'About Us', href: '/about', iconName: 'Compass' as const },
];

export const FOOTER_COLUMNS = {
  company: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Insights', href: '/insights' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ],
  solutions: [
    { label: 'AXS Lync', href: '/lync' },
    { label: 'AXS Studio', href: '/studio' },
    { label: 'AXSessories', href: '/axsessories' },
  ],
  lync: [
    { label: 'Restaurant Websites', href: '/lync#restaurant-websites' },
    { label: 'Direct Ordering', href: '/lync#direct-ordering' },
    { label: 'WhatsApp Automation', href: '/lync#whatsapp-automation' },
    { label: 'Digital Menus', href: '/lync#digital-menu' },
    { label: 'POS & Operations', href: '/lync#restaurant-pos' },
    { label: 'SEO & Google Business', href: '/lync#restaurant-seo' },
  ],
  studio: [
    { label: 'Branding & Creative', href: '/studio#branding' },
    { label: 'Digital Marketing', href: '/studio#performance-marketing' },
    { label: 'Restaurant CRM', href: '/studio#restaurant-crm' },
    { label: 'Customer Retention', href: '/studio#customer-retention' },
    { label: 'Campaign Management', href: '/studio#promotional-campaigns' },
    { label: 'Performance Marketing', href: '/studio#performance-marketing' },
  ],
};
