export const SITE = {
  name: 'AXS Labs',
  domain: 'https://axslabs.in',
  shortTagline:
    'The Digital Infrastructure & Growth Partner for Restaurants.',
  positioning: 'AXS Labs — The Digital Infrastructure & Growth Partner for Restaurants.',
  supportingStatement:
    'We build, implement and manage the infrastructure that helps restaurants operate smarter, connect better and grow.',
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
    founderPhoneDisplay: '+91 9123004152',
    founderPhoneRaw: '9123004152',
    teamPhoneDisplay: '+91 7003951988',
    teamPhoneRaw: '7003951988',
    whatsappUrl: 'https://wa.me/917003951988?text=Hey%2C%20I%20want%20to%20book%20a%20demo',
    whatsappPlainUrl: 'https://wa.me/917003951988',
    telTeamUrl: 'tel:+917003951988',
    telFounderUrl: 'tel:+919123004152',
    emailPrimary: 'contact.axslabs@gmail.com',
    emailSecondary: 'axs.labs28@gmail.com',
    mailtoUrl: 'mailto:contact.axslabs@gmail.com',
    address: '14/1, Mofidul Islam Lane, Kolkata 700014, West Bengal, India',
    instagramHandle: '@axs_labs',
    instagramUrl: 'https://www.instagram.com/axs_labs/',
    facebookHandle: '@axs_labs',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61560646619451',
  },
  legalEffectiveDate: '28.07.2026',
} as const;

export type NavIconKey =
  | 'logo'
  | 'user'
  | 'bot'
  | 'sparkles'
  | 'nfc'
  | 'layers'
  | 'file-text'
  | 'compass'
  | 'shield-check'
  | 'headset';

export interface NavRouteItem {
  id: string;
  label: string;
  href: string;
  subtitle: string;
  icon: NavIconKey;
  badge?: string;
}

export const ALL_NAV_ROUTES: NavRouteItem[] = [
  {
    id: 'home',
    label: 'Home',
    href: '/',
    subtitle: 'Digital infrastructure & growth overview',
    icon: 'logo',
  },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    subtitle: 'Founder story, mission & engineering principles',
    icon: 'user',
  },
  {
    id: 'axs-lync',
    label: 'AXS Lync',
    href: '/axs-lync',
    subtitle: 'Websites, direct ordering, WhatsApp AI & POS',
    icon: 'bot',
    badge: 'Tech & Ops',
  },
  {
    id: 'axs-studio',
    label: 'AXS Studio',
    href: '/axs-studio',
    subtitle: 'Creative, Reels, local SEO & guest CRM',
    icon: 'sparkles',
    badge: 'Brand & Growth',
  },
  {
    id: 'axsessories',
    label: 'AXSessories',
    href: '/axsessories',
    subtitle: 'Smart NFC & QR tabletop standees',
    icon: 'nfc',
    badge: 'Hardware',
  },
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    subtitle: 'Integrated 10-pillar hospitality infrastructure stack',
    icon: 'layers',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    href: '/pricing',
    subtitle: 'Modular scope plans & 50/50 payment terms',
    icon: 'file-text',
  },
  {
    id: 'insights',
    label: 'Insights',
    href: '/insights',
    subtitle: 'Editorial guides on direct ordering & CRM',
    icon: 'compass',
  },
  {
    id: 'legal',
    label: 'Legal & Policies',
    href: '/legal',
    subtitle: 'Compliance, refunds, terms & privacy governance',
    icon: 'shield-check',
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
    subtitle: 'Direct line, WhatsApp demo & consultation desk',
    icon: 'headset',
  },
];

export const BOTTOM_ECOSYSTEM_ITEMS = [
  {
    id: 'axs-lync',
    label: 'AXS Lync',
    href: '/axs-lync',
    aliasHref: '/lync',
    icon: 'bot' as const,
  },
  {
    id: 'axs-studio',
    label: 'AXS Studio',
    href: '/axs-studio',
    aliasHref: '/studio',
    icon: 'sparkles' as const,
  },
  {
    id: 'axsessories',
    label: 'AXSessories',
    href: '/axsessories',
    aliasHref: '/axsessories',
    icon: 'nfc' as const,
  },
] as const;

export const FOOTER_COLUMNS = {
  primary: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Insights', href: '/insights' },
  ],
  ecosystem: [
    { label: 'AXS Lync', href: '/axs-lync' },
    { label: 'AXS Studio', href: '/axs-studio' },
    { label: 'AXSessories', href: '/axsessories' },
    { label: 'Legal & Policies', href: '/legal' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Legal Hub', href: '/legal' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ],
};
