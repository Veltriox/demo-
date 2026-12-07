export interface EnterprisePlatform {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  summary: string;
  industries: string[];
  keyFeatures: string[];
  architectureHighlight: string;
  relatedServiceSlug: string;
}

export const ENTERPRISE_PLATFORMS: EnterprisePlatform[] = [
  {
    id: 'crm',
    code: 'PLATFORM // 01',
    name: 'CRM Suite',
    subtitle: 'Customer Relationship & Pipeline Intelligence',
    summary:
      'Centralizes customer records, automates lead nurturing, merges front-office sales with back-office operations, and surfaces real-time conversion analytics.',
    industries: ['Retail', 'Banking', 'Insurance', 'Pharmaceuticals', 'Media'],
    keyFeatures: [
      'Unified 360-degree customer & account database',
      'Automated follow-up, ticket routing & pipeline stages',
      'Front-office sales integrated directly with billing & ERP',
      'Campaign ROI attribution and trial-user conversion tracking',
    ],
    architectureHighlight: 'API-first REST integration with Salesforce, HubSpot, Zoho & legacy SQL databases',
    relatedServiceSlug: 'crm-solutions',
  },
  {
    id: 'erp',
    code: 'PLATFORM // 02',
    name: 'ERP Software',
    subtitle: 'Enterprise Resource & Operations Core',
    summary:
      'Connects finance, inventory, product lifecycle, procurement, billing, sales, and HR onto a single shared database for real-time executive decision-making.',
    industries: ['Manufacturing', 'Distribution', 'Wholesale', 'Multi-Branch Enterprises'],
    keyFeatures: [
      'Common shared database eliminating departmental silos',
      'Real-time inventory control, stock alerts & procurement workflows',
      'Automated billing, invoicing & financial ledger reconciliation',
      'Customizable business modules tailored to enterprise SOPs',
    ],
    architectureHighlight: 'High-integrity transactional SQL core with role-gated departmental modules',
    relatedServiceSlug: 'software-web-development',
  },
  {
    id: 'hrms',
    code: 'PLATFORM // 03',
    name: 'HRMS System',
    subtitle: 'Human Resources & Workforce Lifecycle',
    summary:
      'Streamlines recruitment, applicant tracking, employee onboarding, attendance records, document vaults, project allocation, and performance management.',
    industries: ['Corporate Teams', 'Technology Firms', 'Healthcare', 'Service Enterprises'],
    keyFeatures: [
      'Applicant tracking & structured recruitment pipeline',
      'Centralized employee directory & encrypted document vault',
      'Attendance, leave policies, reminders & project tracking',
      'Compensation, training plans & performance evaluation cycles',
    ],
    architectureHighlight: 'Encrypted PII storage with granular HR, manager & employee self-service RBAC',
    relatedServiceSlug: 'software-tools-setup',
  },
  {
    id: 'ims',
    code: 'PLATFORM // 04',
    name: 'Institute Management (IMS)',
    subtitle: 'Multi-Campus Education & Training ERP',
    summary:
      'Manages admissions, student/faculty portals, fee collection, automated SMS/email alerts, library circulation, payroll, and branch-level governance.',
    industries: ['Universities', 'Technical Academies', 'Training Institutes', 'Multi-Branch Schools'],
    keyFeatures: [
      'Master admin console overseeing multiple institute branches',
      'Dedicated student & staff portals for attendance, grades & fees',
      'Automated admission, fee due & enquiry notification alerts',
      'Integrated library tracking, helpdesk ticketing & payroll management',
    ],
    architectureHighlight: '24/7 cloud-accessible multi-tenant architecture with center-level role control',
    relatedServiceSlug: 'software-web-development',
  },
  {
    id: 'pos',
    code: 'PLATFORM // 05',
    name: 'Point of Sale (POS)',
    subtitle: 'Retail & Hospitality Checkout Engine',
    summary:
      'High-speed checkout terminals for retail stores and restaurants featuring barcode scanning, kitchen order routing, centralized pricing, and live multi-store stock sync.',
    industries: ['Retail Chains', 'Hospitality & Restaurants', 'Franchises', 'Specialty Stores'],
    keyFeatures: [
      'Fast checkout supporting barcode scanners, receipt & kitchen printers',
      'Real-time inventory deduction & multi-location stock synchronization',
      'Centralized price consistency and instant promotional overrides',
      'Unique employee PIN/ID tracking across shared POS terminals',
    ],
    architectureHighlight: 'Resilient terminal sync connecting front-desk, back-kitchen & cloud HQ inventory',
    relatedServiceSlug: 'it-consulting-infrastructure',
  },
];
