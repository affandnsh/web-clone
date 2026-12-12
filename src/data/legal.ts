export interface FolderCardContent {
  cardTitle: string;
  subtitle?: string;
  clauses: {
    heading?: string;
    body: string;
  }[];
  footerLink?: {
    label: string;
    href: string;
  };
}

export interface LegalFolder {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  cards: FolderCardContent[];
}

export const HOME_LEGAL_FOLDERS: LegalFolder[] = [
  {
    id: 'home-commercial',
    tabLabel: '01 · Commercial & Refunds',
    title: 'Commercial Terms & Refunds',
    summary:
      'Service scope, 50/50 implementation payment milestone policy, and independent client operational responsibilities.',
    cards: [
      {
        cardTitle: 'Nature of Services & Client Scope',
        subtitle: 'Operational clarity before engagement',
        clauses: [
          {
            heading: 'Digital Infrastructure Provider',
            body: 'AXS Labs operates exclusively as a digital infrastructure, software development, technology and automation service provider. The Client remains solely responsible for restaurant operations, food quality, pricing, fulfilment, refunds, and statutory filings.',
          },
          {
            heading: 'Direct Payment Routing',
            body: 'Customer payments are routed directly to the Client’s designated payment gateway or bank account. AXS Labs does not ordinarily receive, hold, or control customer funds.',
          },
        ],
        footerLink: {
          label: 'Read Full Terms & Conditions',
          href: '/terms-and-conditions',
        },
      },
      {
        cardTitle: '50/50 Payment & Non-Refundable Setup',
        subtitle: 'Custom implementation commercial structure',
        clauses: [
          {
            heading: '50% Advance / 50% Completion',
            body: 'A 50% advance payment of the agreed implementation fee is required upon signing the Service Agreement before commencement of work (non-refundable to initiate development). The remaining 50% balance is payable upon completion of agreed deliverables and before final deployment or handover.',
          },
          {
            heading: 'Custom Work & Third-Party Expenses',
            body: 'Implementation and setup fees for commenced or completed custom work are non-refundable, subject to applicable law. Advertising budgets, API charges, and external subscriptions are separately payable.',
          },
        ],
        footerLink: {
          label: 'View Full Refund Policy',
          href: '/terms-and-conditions',
        },
      },
    ],
  },
  {
    id: 'home-privacy-liability',
    tabLabel: '02 · Privacy & Liability',
    title: 'Privacy, Governance & Liability',
    summary:
      'Data ownership boundaries, lawful platform usage, IP retention, and legal effective date 28.07.2026.',
    cards: [
      {
        cardTitle: 'Data Ownership & Lawful Usage',
        subtitle: 'Client records vs. proprietary platform',
        clauses: [
          {
            heading: 'Client Data Ownership',
            body: 'Restaurant-specific business information and customer records remain subject to the Client’s ownership and applicable data protection rights. AXS Labs retains ownership of its software architecture, source code, and automation workflows.',
          },
          {
            heading: 'Lawful & Accurate Records',
            body: 'All platform usage must remain lawful and accurate. Creating fake bills, manipulating GST, suppressing sales, or misusing customer data is strictly prohibited.',
          },
        ],
        footerLink: {
          label: 'Read Privacy Policy',
          href: '/privacy-policy',
        },
      },
      {
        cardTitle: 'Legal Disclaimer & Governance',
        subtitle: 'Effective Date: 28.07.2026 · Kolkata Jurisdiction',
        clauses: [
          {
            heading: 'No Business Guarantees',
            body: 'AXS Labs does not guarantee specific sales, revenue, profits, or customer growth. Aggregate contractual liability is capped to the professional fees received in the preceding three months, subject to statutory limits.',
          },
          {
            heading: 'Governing Law',
            body: 'Governed by Indian law, with courts of competent jurisdiction in Kolkata, West Bengal, subject to applicable law and signed Master Service Agreements.',
          },
        ],
        footerLink: {
          label: 'Open Complete Legal Hub',
          href: '/terms-and-conditions',
        },
      },
    ],
  },
];

export const TERMS_LEGAL_FOLDERS: LegalFolder[] = [
  {
    id: 'folder-terms',
    tabLabel: 'Folder 01 · Terms',
    title: 'Terms & Conditions',
    summary:
      'Clauses 1–10 covering service scope, client operations, taxation, direct payments, third-party dependencies, and Kolkata jurisdiction.',
    cards: [
      {
        cardTitle: 'Terms & Conditions — Clauses 1 to 5',
        subtitle: 'Service Nature, Responsibility, Taxation & Payments',
        clauses: [
          {
            heading: '1. Nature of Services',
            body: 'AXS Labs operates exclusively as a digital infrastructure, software development, technology and automation service provider. We develop and maintain websites, dashboards, POS systems, CRM, ordering systems, AI assistants, integrations and related digital solutions.',
          },
          {
            heading: '2. Client Responsibility',
            body: 'The Client is solely responsible for its business operations, employees, products, pricing, food quality, order fulfilment, delivery, customer service, refunds, reservations and commercial commitments.',
          },
          {
            heading: '3. Lawful Usage',
            body: 'The Client and its authorised Users must use the platform responsibly and lawfully. Creating fake bills, false entries, manipulating GST, suppressing sales, concealing transactions, generating misleading records, committing fraud or engaging in any unlawful activity is strictly prohibited.',
          },
          {
            heading: '4. Billing & Taxation',
            body: "AXS Labs provides billing and invoicing functionality as a technological tool. The Client is responsible for the accuracy of all invoices, financial entries, GST rates, tax calculations, HSN/SAC classifications, accounting records and statutory filings. Configurations must be reviewed by the Client's appointed CA or tax professional.",
          },
          {
            heading: '5. Payments',
            body: "Customer payments are routed directly to the Client's designated payment gateway or bank account. AXS Labs does not ordinarily receive, hold or control customer funds. Payment settlements, chargebacks, refunds and financial disputes remain the Client's responsibility.",
          },
        ],
      },
      {
        cardTitle: 'Terms & Conditions — Clauses 6 to 10',
        subtitle: 'Third-Party Services, Security & Governing Law',
        clauses: [
          {
            heading: '6. Third-Party Services',
            body: 'The platform may depend on Meta, WhatsApp, hosting providers, APIs, payment gateways and other external services. AXS Labs is not responsible for interruptions, policy changes, restrictions or failures originating from third parties beyond its reasonable control.',
          },
          {
            heading: '7. No Business Guarantees',
            body: 'AXS Labs does not guarantee specific sales, revenue, profits, customer acquisition, orders or business growth.',
          },
          {
            heading: '8. Account Security',
            body: 'The Client is responsible for maintaining confidential login credentials, controlling employee access and preventing unauthorised use of its accounts.',
          },
          {
            heading: '9. Suspension & Termination',
            body: 'AXS Labs may suspend or terminate services for non-payment, unlawful activities, misuse, security threats or material contractual breaches, subject to applicable law and contractual obligations.',
          },
          {
            heading: '10. Governing Law',
            body: 'These Terms are governed by Indian law. Subject to applicable law and contractual dispute-resolution provisions, courts of competent jurisdiction in Kolkata, West Bengal, shall have jurisdiction.',
          },
        ],
      },
    ],
  },
  {
    id: 'folder-refund-privacy',
    tabLabel: 'Folder 02 · Refunds & Privacy',
    title: 'Refund, Cancellation & Privacy Policy',
    summary:
      '50/50 implementation payment rules, non-refundable custom development terms, and data protection obligations.',
    cards: [
      {
        cardTitle: 'Refund & Cancellation Policy',
        subtitle: 'Implementation milestones, retainers & external budgets',
        clauses: [
          {
            heading: '1. 50% Advance',
            body: 'A 50% advance payment of the agreed implementation fee is required upon signing the Service Agreement, before commencement of work (non-refundable to initiate development).',
          },
          {
            heading: '2. Remaining 50%',
            body: 'The balance is payable upon completion of agreed deliverables and before final deployment, installation or handover.',
          },
          {
            heading: '3. No Refund on Custom Work',
            body: 'Since AXS Labs provides customised development and implementation services, implementation and setup fees and payments for commenced or completed work are non-refundable, subject to applicable law.',
          },
          {
            heading: '4. Commercial Circumstances',
            body: 'Change of mind, business closure, non-utilisation or failure to achieve expected business results does not independently qualify for a refund.',
          },
          {
            heading: '5. Monthly Maintenance & Retainers',
            body: 'Monthly maintenance and retainer/subscription fees are billed separately and are generally non-refundable for a commenced billing period; any exception or partial return of a monthly retainer is evaluated strictly on a case-by-case basis, subject to applicable law and the signed agreement.',
          },
          {
            heading: '6. Third-Party Expenses',
            body: 'Third-party expenses, advertising budgets, API charges, subscriptions and other approved external expenses are separately payable by the Client.',
          },
          {
            heading: '7. Outstanding Balances',
            body: 'Outstanding payments remain due even if the Client discontinues using the platform.',
          },
        ],
      },
      {
        cardTitle: 'Privacy & Data Protection Policy',
        subtitle: 'Safeguards, ownership, consent & retention',
        clauses: [
          {
            heading: '1. Data Protection',
            body: 'AXS Labs shall implement reasonable technical and organisational safeguards to protect Client and customer information processed through its infrastructure.',
          },
          {
            heading: '2. Data Ownership',
            body: "Restaurant-specific business information and customer records remain subject to the Client's ownership and applicable data protection rights. AXS Labs retains ownership of its software, architecture, database structures and proprietary technology.",
          },
          {
            heading: '3. Client Responsibility',
            body: 'The Client is responsible for obtaining necessary customer permissions, maintaining lawful consent, controlling employee access and using customer information appropriately.',
          },
          {
            heading: '4. Unauthorised Disclosure',
            body: 'AXS Labs shall not be responsible for data leakage, misuse or disclosure caused by the Client, its employees, shared credentials, compromised devices, unauthorised downloads or insecure external systems, to the extent attributable to those circumstances.',
          },
          {
            heading: '5. Security Incidents',
            body: 'AXS Labs shall address security incidents within its infrastructure in accordance with its applicable contractual and legal obligations and provide appropriate cooperation and notifications.',
          },
          {
            heading: '6. Third-Party Processing',
            body: 'Certain information may be processed through hosting providers, Meta, WhatsApp, AI services and other integrations necessary to deliver the contracted services.',
          },
          {
            heading: '7. Data Retention',
            body: 'Information may be retained for service delivery, security, backups, legal compliance and contractual purposes. Upon termination, reasonable data export and deletion arrangements shall apply, subject to legal and technical requirements.',
          },
          {
            heading: '8. Confidentiality',
            body: 'Both parties shall protect confidential business information and shall not disclose it to unauthorised parties.',
          },
        ],
      },
    ],
  },
  {
    id: 'folder-acceptable-use',
    tabLabel: 'Folder 03 · Acceptable Use',
    title: 'Documentation & Acceptable Use',
    summary:
      'Accurate record entry, employee permission discipline, audit boundaries, and lawful investigation cooperation.',
    cards: [
      {
        cardTitle: 'Documentation & Acceptable Use — Clauses 1 to 6',
        subtitle: 'Platform integrity & operational verification',
        clauses: [
          {
            heading: '1. Accurate Information',
            body: 'All information entered into the platform must be accurate, genuine and lawfully obtained.',
          },
          {
            heading: '2. Operational Verification',
            body: 'The Client is responsible for verifying all orders, invoices, payment records, GST configurations, discounts, refunds and financial reports.',
          },
          {
            heading: '3. Prohibition of Manipulation',
            body: 'Creating fictitious transactions, manipulating financial records, issuing false bills, suppressing sales or deliberately omitting transactions is strictly prohibited.',
          },
          {
            heading: '4. Authorised Personnel',
            body: 'The Client must ensure that employees and authorised Users operate the platform responsibly and within their assigned permissions.',
          },
          {
            heading: '5. Technical Activity Logs',
            body: 'AXS Labs may maintain technical activity logs and access records for security, troubleshooting and investigation purposes. These logs are not a substitute for statutory accounting records.',
          },
          {
            heading: '6. Access Restrictions & Compliance',
            body: 'AXS Labs reserves the right to restrict access, preserve relevant records and cooperate with lawful investigations where misuse or unlawful activity is suspected.',
          },
        ],
      },
    ],
  },
  {
    id: 'folder-disclaimer-ip',
    tabLabel: 'Folder 04 · Disclaimer & IP',
    title: 'Legal Disclaimer, Liability & Intellectual Property',
    summary:
      'Independent provider role, liability cap, indemnification, IP retention, and acceptance acknowledgement.',
    cards: [
      {
        cardTitle: 'Liability & Role Boundaries — Clauses 1 to 5',
        subtitle: 'Independent provider scope & limitation of liability',
        clauses: [
          {
            heading: '1. Independent Service Provider',
            body: "AXS Labs is not the Client's business operator, seller, payment intermediary, accountant, CA, auditor or legal representative.",
          },
          {
            heading: '2. Financial & Regulatory Liability',
            body: 'The Client is solely responsible for its GST, taxation, licences, statutory compliance, accounting, invoices and financial transactions. AXS Labs shall not be responsible for fraudulent or misleading activities performed or authorised by the Client or its personnel.',
          },
          {
            heading: '3. Operational Liability',
            body: 'AXS Labs is not responsible for food quality, preparation, delivery, customer disputes, employee misconduct or other physical business operations.',
          },
          {
            heading: '4. Third-Party Failures',
            body: 'AXS Labs shall not be liable for losses caused by external service outages, API changes, payment gateway failures or circumstances beyond its reasonable control.',
          },
          {
            heading: '5. Limitation of Liability',
            body: 'To the maximum extent permitted by law, AXS Labs shall not be liable for indirect losses, lost profits, lost revenue or business interruption. Its aggregate contractual liability shall be limited to the professional fees received from the affected Client during the three months preceding the event giving rise to the claim, subject to liabilities that cannot legally be excluded or limited.',
          },
        ],
      },
      {
        cardTitle: 'Indemnification & Intellectual Property — Clauses 6 to 9',
        subtitle: 'Proprietary technology vs. Client brand assets',
        clauses: [
          {
            heading: '6. Indemnification',
            body: "The Client shall indemnify and hold AXS Labs and its authorised representatives harmless against third-party claims, losses and reasonable legal expenses arising from the Client's unlawful activities, fraudulent transactions, regulatory violations, misuse of customer data, intellectual property infringement or breach of these Terms, except to the extent caused by AXS Labs' own acts or omissions for which it is legally responsible.",
          },
          {
            heading: '7. Intellectual Property',
            body: 'All proprietary software, source code, backend architecture, automation workflows, database structures and underlying technology remain the intellectual property of AXS Labs unless otherwise agreed in writing. The Client retains ownership of its original brand assets and business information.',
          },
          {
            heading: '8. No Transfer of Ownership',
            body: "Payment for development or implementation grants the Client the agreed right to use the delivered services, not automatic ownership of AXS Labs' underlying software or proprietary technology.",
          },
          {
            heading: '9. Legal Compliance',
            body: 'Nothing in these Terms excludes any statutory responsibility, liability or legal obligation that cannot lawfully be excluded.',
          },
        ],
      },
      {
        cardTitle: 'Acceptance & Acknowledgement',
        subtitle: 'Master Service Agreement precedence · Effective Date 28.07.2026',
        clauses: [
          {
            heading: 'Acceptance & Acknowledgement',
            body: 'By accessing and using the AXS Labs platform, the Client and its authorised Users acknowledge that they have read and accepted these policies. The Client confirms that it understands its independent responsibilities regarding business operations, financial transactions, taxation, statutory compliance, customer information and lawful platform usage. These policies supplement the applicable signed Master Service Agreement and Service Agreement. In case of inconsistency, the applicable signed agreement shall prevail for matters specifically covered therein, subject to applicable law.',
          },
          {
            heading: 'Official Stamp',
            body: 'AXS LABS • Digital Infrastructure • Restaurant Technology • Software Architecture • AI & Automation | Official Contact: contact.axslabs@gmail.com | Effective Date: 28.07.2026',
          },
        ],
      },
    ],
  },
];
