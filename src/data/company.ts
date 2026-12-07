export interface NavItem {
  label: string;
  to: string;
  hasMegaMenu?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  domain: string;
}

export interface MetricStat {
  value: string;
  label: string;
  detail: string;
}

export interface TechCategoryGroup {
  category: string;
  items: string[];
}

export const COMPANY_INFO = {
  legalName: 'Ferrissoft Technologies Inc.',
  shortName: 'Ferrissoft Technologies',
  tagline:
    'Ferrissoft Technologies helps growth-minded businesses build, secure and scale their digital operations through cybersecurity, cloud infrastructure, custom software engineering and intelligent business solutions.',
  headquarters: {
    label: 'USA Headquarters',
    street: '33 Fountayne Ln',
    cityStateZip: 'Lawrence Township, NJ 08648',
    country: 'United States',
    fullAddress: '33 Fountayne Ln, Lawrence Township, NJ 08648, United States',
    mapUrl:
      'https://www.google.com/maps/place/Ferrissoft+Technologies+Inc./@40.2767032,-74.6826044,17z/data=!4m14!1m7!3m6!1s0x89c3e18cbc43ffff:0x32543a2be7b8042d!2sFerrissoft+Technologies+Inc.!8m2!3d40.2766991!4d-74.6800295!16s%2Fg%2F11ghr0m8ys!3m5!1s0x89c3e18cbc43ffff:0x32543a2be7b8042d!8m2!3d40.2766991!4d-74.6800295!16s%2Fg%2F11ghr0m8ys?entry=ttu',
  },
  phoneDisplay: '(609) 712-2785',
  phoneHref: 'tel:+16097122785',
  email: 'support@ferrissoft.com',
  emailHref: 'mailto:support@ferrissoft.com',
  linkedinUrl: 'https://www.linkedin.com/company/ferrissoft-technologies-inc/',
  websiteUrl: 'https://www.ferrissoft.com',
  supportHours: '24/7 Customer Support & US Business-Hour Engineering',
  copyrightYear: 2026,
} as const;

export const MAIN_NAVIGATION: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasMegaMenu: true },
  { label: 'Platforms', to: '/platforms' },
  { label: 'Process & Security', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
];

// Strictly static, verified metrics derived from Ferrissoft capabilities and service scope
export const CORE_METRICS: MetricStat[] = [
  {
    value: '08',
    label: 'Specialized Practice Pillars',
    detail: 'Software & Web, CRM, Cloud IT, SEO, Workplace Tools, Security, Support & US Delivery',
  },
  {
    value: '10+',
    label: 'Countries Served Globally',
    detail: 'International software & IT delivery governed from Lawrence Township, NJ',
  },
  {
    value: '24/7',
    label: 'Customer & Technical Support',
    detail: 'Continuous operational monitoring, diagnostics, and SLA responsiveness',
  },
  {
    value: '05',
    label: 'Enterprise Software Suites',
    detail: 'CRM, ERP, HRMS, Institute Management (IMS) & Point of Sale (POS)',
  },
];

export const TECH_STACK_GROUPS: TechCategoryGroup[] = [
  {
    category: 'Software & Web',
    items: ['React & Next.js', 'TypeScript & Node.js', '.NET Core & Java', 'iOS, Android & Cross-Platform'],
  },
  {
    category: 'CRM & Enterprise Data',
    items: ['Salesforce & HubSpot', 'Microsoft 365 & SharePoint', 'PostgreSQL & SQL Server', 'Oracle & MySQL'],
  },
  {
    category: 'Cloud & Networking',
    items: ['AWS & Microsoft Azure', 'Multi-Band Enterprise Wi-Fi', 'VLAN & Firewall Routing', 'Linux & Windows Server'],
  },
  {
    category: 'Security & Governance',
    items: ['Zero-Trust IAM & MFA', 'VPN / VPA Enclaves', 'OWASP Assessment', 'Endpoint Hardening'],
  },
];

export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'enterprise-web-sla',
    quote:
      'Ferrissoft has helped us in developing web for more than a year. They have been managing the applications effectively based on agreed application performance and service SLAs. They have solved issues relating to the business and handled the continuous releases of the applications.',
    author: 'Enterprise Web Client',
    role: 'Long-Term SLA Partner',
    domain: 'Web & Application Engineering',
  },
  {
    id: 'mobile-precision',
    quote:
      'Ferrissoft has been very prompt in developing a flawless mobile application that could get to my specifications. The team had professionals who helped me through every step. From the beginning to end their communication, attentiveness and attention to the details were very helpful.',
    author: 'Mobile Product Client',
    role: 'Application Stakeholder',
    domain: 'Mobile Application Development',
  },
  {
    id: 'growth-delivery',
    quote:
      'Ferrissoft has best communication skills to deal with the problems. It helped in internet marketing and provided international standard quality service in timeframes that exceed any other service sector that I have come into contact with.',
    author: 'Digital Marketing Client',
    role: 'Growth Partner',
    domain: 'Digital Marketing & SEO',
  },
  {
    id: 'mark-steeve',
    quote:
      'Ferrissoft is a good communicator and very meticulous. The project was delivered in time. They carried out updates and maintenance which enabled me to better track users and provide support. Now, I am able to chase up trial users and increase sales.',
    author: 'Mark Steeve',
    role: 'Commercial Director',
    domain: 'Software & Maintenance',
  },
];

export const CLIENT_SECTORS = [
  'Retail & E-Commerce',
  'Banking & Financial Services',
  'Insurance',
  'Pharmaceuticals & Healthcare',
  'Education & Training Institutes',
  'Media & Technology Enterprises',
] as const;
