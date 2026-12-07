export type ServiceIconKey =
  | 'shield'
  | 'server'
  | 'code'
  | 'users'
  | 'trending'
  | 'headphones'
  | 'wrench'
  | 'flag';

export interface ServiceProcessStep {
  phase: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePillar {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  icon: ServiceIconKey;
  accentHex: string;
  badgeText: string;
  featuredStat: string;
  deliverables: string[];
  capabilities: string[];
  techStack: string[];
  outcomes: string[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFaq[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'software-web-development',
    slug: 'software-web-development',
    number: '01',
    title: 'Software & Web Development',
    shortTitle: 'Software & Web',
    category: 'Full-Stack Engineering',
    tagline: 'Custom web platforms, mobile apps, e-commerce, and enterprise software.',
    summary:
      'End-to-end engineering across React, Next.js, .NET, Java, Node.js, native iOS/Android mobile apps, custom portals, and automated QA testing.',
    description:
      'Extending Ferrissoft’s proven heritage in custom software, CMS portals, e-commerce, and mobile app development, our engineering teams craft fast, maintainable digital products. We replace brittle legacy systems with modular APIs, accessible responsive frontends, and rigorously tested mobile and enterprise applications.',
    icon: 'code',
    accentHex: '#60a5fa',
    badgeText: 'Web · Mobile · API',
    featuredStat: 'Iterative Prototyping + Automated QA',
    deliverables: [
      'Custom Web Applications & High-Converting Marketing Sites (React / Next.js / TypeScript)',
      'Enterprise Software & API Modernization (.NET Core, Node.js, Java, Python)',
      'B2B & B2C Web Portals, CMS Platforms & E-Commerce Checkout Systems',
      'Native & Cross-Platform Mobile Apps (iOS, Android, React Native, Flutter)',
      'E-Learning / LMS Platforms & Custom Database Engineering',
      'Automated & Manual Software Quality Assurance (QA) Suites',
    ],
    capabilities: [
      'Custom Full-Stack Web Apps',
      'iOS & Android Mobile Engineering',
      'Enterprise Portal & E-Commerce',
      'SharePoint & Legacy Modernization',
    ],
    techStack: ['React / Next.js', 'TypeScript', '.NET Core / C#', 'Node.js & Python', 'iOS / Android', 'PostgreSQL & Oracle'],
    outcomes: [
      'Accelerate release velocity through iterative prototyping and CI/CD pipelines',
      'Unify fragmented spreadsheets and manual processes into clean web portals',
      'Deliver responsive, accessible interfaces validated across mobile and desktop',
    ],
    processSteps: [
      {
        phase: '01 / Prototype',
        title: 'Requirements & Interactive Wireframes',
        detail: 'Translate business rules into clickable architecture prototypes before coding.',
      },
      {
        phase: '02 / Engineer',
        title: 'Iterative Agile Sprints',
        detail: 'Build modular backend APIs, clean database schemas, and crisp UI components.',
      },
      {
        phase: '03 / Verify',
        title: 'Automated QA & Production Launch',
        detail: 'Execute unit, integration, and cross-device QA checks prior to zero-downtime rollout.',
      },
    ],
    faqs: [
      {
        question: 'Can Ferrissoft modernize an older ASP.NET, PHP, or legacy web application?',
        answer:
          'Yes. We routinely migrate legacy ASP.NET, PHP/CMS, and older enterprise databases onto modern React/Next.js frontends and cloud-ready APIs without losing business data.',
      },
      {
        question: 'Do you build both iOS/Android apps and web portals together?',
        answer:
          'Yes. We architect shared backend APIs and payment/notification gateways that power web dashboards and native/cross-platform mobile apps simultaneously.',
      },
    ],
  },
  {
    id: 'crm-solutions',
    slug: 'crm-solutions',
    number: '02',
    title: 'CRM Solutions',
    shortTitle: 'CRM Solutions',
    category: 'Revenue & Operations',
    tagline: 'Unified customer pipelines bridging sales, marketing, and back-office systems.',
    summary:
      'Custom CRM platforms plus Salesforce, HubSpot, Microsoft Dynamics 365, and Zoho deployments tailored to retail, healthcare, finance, and B2B teams.',
    description:
      'Customer retention stalls when lead data lives in disconnected silos. Ferrissoft engineers custom CRM systems and tailors leading enterprise CRM platforms to automate lead scoring, merge front-office sales with back-office ERP/billing, and give leadership real-time pipeline clarity.',
    icon: 'users',
    accentHex: '#818cf8',
    badgeText: 'Sales & Lifecycle',
    featuredStat: 'Front-to-Back Office Data Sync',
    deliverables: [
      'Custom CRM Software Architecture & Role-Based Customer Portals',
      'Salesforce, HubSpot, Microsoft Dynamics 365 & Zoho Implementation',
      'Sales-to-Marketing Funnel & Workflow Automation',
      'Bi-Directional ERP, Billing, Email & Telephony Integration',
      'Data Deduplication, Legacy Migration & Pipeline Analytics Dashboards',
      'Industry Vertical Workflows (Retail, Banking, Pharma, Insurance, Media)',
    ],
    capabilities: [
      'Custom CRM Builds',
      'Platform Customization & Migration',
      'Automated Lead & SLA Routing',
      'Revenue Attribution Analytics',
    ],
    techStack: ['Salesforce', 'HubSpot', 'Zoho CRM', 'Dynamics 365', 'REST / GraphQL APIs', 'Power BI'],
    outcomes: [
      'Eliminate lead leakage with automated assignment and follow-up reminders',
      'Merge customer interactions, quotes, invoicing, and support tickets in one record',
      'Empower commercial directors with clean trial-to-paid and renewal metrics',
    ],
    processSteps: [
      {
        phase: '01 / Map',
        title: 'Sales Stage & Data Audit',
        detail: 'Define lifecycle stages, SLA handoffs, and source systems requiring synchronization.',
      },
      {
        phase: '02 / Configure',
        title: 'CRM Build, Automation & Integrations',
        detail: 'Customize schemas, lead rules, webhooks, and ERP/marketing tool connectors.',
      },
      {
        phase: '03 / Adopt',
        title: 'Clean Migration & Team Enablement',
        detail: 'Import sanitized customer data and train sales/support teams on daily workflows.',
      },
    ],
    faqs: [
      {
        question: 'Should we choose a custom CRM or customize Salesforce / HubSpot / Zoho?',
        answer:
          'We help evaluate both options objectively: off-the-shelf CRMs launch fast for standard sales pipelines, while custom CRMs eliminate per-seat licensing costs when you have specialized workflows or proprietary portals.',
      },
      {
        question: 'Can our CRM sync with existing ERP, HRMS, or POS databases?',
        answer:
          'Yes. Integrating CRM customer records with ERP inventory, billing, and POS transactions is one of our core enterprise specialties.',
      },
    ],
  },
  {
    id: 'it-consulting-infrastructure',
    slug: 'it-consulting-infrastructure',
    number: '03',
    title: 'IT Consulting & Infrastructure',
    shortTitle: 'Cloud & IT Infra',
    category: 'Architecture & Networking',
    tagline: 'High-availability cloud, routing, and multi-site network engineering.',
    summary:
      'Strategic IT roadmaps, cloud migrations, dual/tri-band enterprise Wi-Fi and router deployments, and resilient server architecture built for scale.',
    description:
      'From physical office routing and enterprise Wi-Fi coverage to hybrid AWS/Azure infrastructure, Ferrissoft designs and deploys infrastructure that stays fast under peak load. We modernize aging hardware, eliminate network bottlenecks, and align IT capital spend with measurable operational resilience.',
    icon: 'server',
    accentHex: '#2dd4bf',
    badgeText: 'Cloud & Network Core',
    featuredStat: 'Multi-Story Wi-Fi, Routing & Cloud Infra',
    deliverables: [
      'Enterprise Network Layout Planning & High-Throughput Wi-Fi Engineering',
      'Dual-Band & Tri-Band Router Installation, VLAN & QoS Configuration',
      'Cloud Architecture & Migration (AWS, Microsoft Azure, Hybrid Virtualization)',
      'Server Consolidation, Active Directory & Domain Topology Design',
      'Bandwidth Balancing, Failover WAN & Latency Diagnostics',
      'IT Modernization Roadmaps & Vendor Architecture Advisory',
    ],
    capabilities: [
      'Office & Campus Wi-Fi Engineering',
      'Cloud & Hybrid Infrastructure',
      'Hardware Lifecycle Planning',
      'Business Continuity & Redundancy',
    ],
    techStack: ['AWS', 'Microsoft Azure', 'Cisco / Ubiquiti', 'VLAN & VPN', 'Linux & Windows Server', 'Docker'],
    outcomes: [
      'Eliminate dead zones and wireless congestion across multi-floor offices',
      'Establish dual-WAN resilience and predictable latency for cloud teams',
      'Lower total cost of ownership by retiring fragmented legacy infrastructure',
    ],
    processSteps: [
      {
        phase: '01 / Survey',
        title: 'Site, Cloud & Bandwidth Assessment',
        detail: 'Inspect floor plans, ISP links, cloud workloads, and single points of failure.',
      },
      {
        phase: '02 / Architect',
        title: 'Segmented Network & Cloud Blueprint',
        detail: 'Design segmented VLANs, secure routing profiles, and scalable cloud topologies.',
      },
      {
        phase: '03 / Commission',
        title: 'Deployment, Load Testing & Handover',
        detail: 'Install hardware, validate failover paths, and document runbooks for your staff.',
      },
    ],
    faqs: [
      {
        question: 'Do you still handle hands-on internet and router installation?',
        answer:
          'Yes. Our networking technicians handle complete physical space planning, dual/tri-band router configuration, VLAN segmentation, and diagnostic tuning for offices and commercial sites.',
      },
      {
        question: 'Can you combine on-premise networking with cloud infrastructure?',
        answer:
          'Absolutely. We specialize in hybrid deployments linking secure local office networks via site-to-site VPN directly into AWS or Azure environments.',
      },
    ],
  },
  {
    id: 'digital-marketing-seo',
    slug: 'digital-marketing-seo',
    number: '04',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Marketing & SEO',
    category: 'Growth & Visibility',
    tagline: 'Technical SEO, high-ROI paid acquisition, analytics, and brand reputation.',
    summary:
      'Data-driven technical & local SEO, SEM/PPC campaigns, social media optimization, conversion rate tuning, and online reputation management.',
    description:
      'Visibility without conversion wastes ad spend. Building on Ferrissoft’s established SEO, PPC, SMM, SMO, and Online Reputation Management practices, we execute measurable growth engines—combining crawlable site architecture, high-intent search campaigns, GA4 funnel attribution, and proactive brand perception.',
    icon: 'trending',
    accentHex: '#34d399',
    badgeText: 'ROI-Driven Growth',
    featuredStat: 'Technical SEO + Paid Search + ORM',
    deliverables: [
      'Technical SEO Audits, Core Web Vitals & Schema Markup Optimization',
      'Local & National US Search Visibility & Authority Link Building',
      'Paid Search & Display Management (Google Ads / LinkedIn / Meta PPC)',
      'Social Media Strategy & Brand Presence Optimization (SMM & SMO)',
      'Online Reputation & Review Management (ORM) + Response Playbooks',
      'GA4 Telemetry, Tag Governance & Conversion Funnel Dashboards',
    ],
    capabilities: [
      'On-Page & Technical SEO',
      'Targeted PPC Lead Generation',
      'Online Reputation Management',
      'Conversion Rate & Funnel Analytics',
    ],
    techStack: ['Google Search Console', 'GA4 & GTM', 'Google Ads', 'SEMrush / Ahrefs', 'LinkedIn Ads', 'Structured JSON-LD'],
    outcomes: [
      'Capture qualified commercial search intent across targeted US geographies',
      'Lower cost-per-acquisition through landing-page speed and message alignment',
      'Protect brand credibility across search results and third-party review sites',
    ],
    processSteps: [
      {
        phase: '01 / Baseline',
        title: 'Technical Crawl & Competitive Audit',
        detail: 'Benchmark rankings, indexation bottlenecks, keyword gaps, and ad waste.',
      },
      {
        phase: '02 / Execute',
        title: 'On-Site Fixes, Content & Paid Funnels',
        detail: 'Deploy technical SEO improvements, high-intent landing pages, and targeted ad sets.',
      },
      {
        phase: '03 / Compound',
        title: 'Attribution & Iterative Optimization',
        detail: 'Track qualified pipeline conversions and reallocate spend toward top-ROI channels.',
      },
    ],
    faqs: [
      {
        question: 'How does Ferrissoft combine web engineering with SEO?',
        answer:
          'Unlike standalone agencies that only write recommendations, our developers directly implement semantic HTML, Core Web Vitals performance fixes, schema markup, and fast landing pages.',
      },
      {
        question: 'Do you handle both organic search and paid campaigns?',
        answer:
          'Yes—we align long-term technical/local SEO compounding with immediate PPC and LinkedIn demand generation.',
      },
    ],
  },
  {
    id: 'software-tools-setup',
    slug: 'software-tools-setup',
    number: '05',
    title: 'Software Tools Setup',
    shortTitle: 'Software Setup',
    category: 'Workplace Enablement',
    tagline: 'Frictionless cloud suites, collaboration tools, SSO, and license readiness.',
    summary:
      'Turnkey setup and migration for Microsoft 365, Google Workspace, SharePoint, Slack/Teams, Jira, accounting/CRM tools, and identity controls.',
    description:
      'Misconfigured SaaS tools create shadow IT, security leaks, and messy handoffs. Ferrissoft handles end-to-end provisioning, data migration, SharePoint intranet structure, SSO/MFA wiring, and permission policies so teams adopt new workplace software cleanly on day one.',
    icon: 'wrench',
    accentHex: '#a78bfa',
    badgeText: 'Turnkey Onboarding',
    featuredStat: 'M365 · Workspace · SharePoint · SSO',
    deliverables: [
      'Microsoft 365 & Google Workspace Tenant Provisioning & Email Migration',
      'SharePoint Portal, Intranet & Document Permission Architecture',
      'Project & Comms Suite Rollout (Slack, Microsoft Teams, Jira, Asana)',
      'Single Sign-On (SSO), MFA & Role-Based Provisioning Workflows',
      'Automated Backup Configuration & SaaS License Cost Optimization',
      'Custom Staff Onboarding Checklists & Admin Handover Training',
    ],
    capabilities: [
      'Email & Cloud Drive Migrations',
      'SharePoint & Intranet Portals',
      'Collaboration & DevOps Tooling',
      'License Audit & Governance',
    ],
    techStack: ['Microsoft 365', 'Google Workspace', 'SharePoint Online', 'Okta / Entra ID', 'Jira & Confluence', 'Slack & Teams'],
    outcomes: [
      'Launch standardized collaboration and document systems without downtime',
      'Eliminate duplicate SaaS licenses and unmonitored shared folders',
      'Connect identity providers cleanly across every team application',
    ],
    processSteps: [
      {
        phase: '01 / Audit',
        title: 'Tool Stack & License Assessment',
        detail: 'Review existing subscriptions, domain DNS records, and user access tiers.',
      },
      {
        phase: '02 / Provision',
        title: 'Clean Configuration & Data Migration',
        detail: 'Configure tenants, security baselines, SSO policies, and migrate mail/files cleanly.',
      },
      {
        phase: '03 / Enable',
        title: 'Rollout & Admin Knowledge Transfer',
        detail: 'Verify every seat works smoothly and provide admin SOPs for ongoing hiring.',
      },
    ],
    faqs: [
      {
        question: 'Can you migrate emails and files without losing historical threads?',
        answer:
          'Yes. We perform staged, verified pre-cutover and delta syncs across Microsoft 365, Google Workspace, and legacy IMAP/SharePoint servers with zero email loss.',
      },
      {
        question: 'Do you still build customized SharePoint document portals?',
        answer:
          'Yes—SharePoint portal branding, document workflows, and secure enterprise intranet architecture remain part of our core enablement suite.',
      },
    ],
  },
  {
    id: 'cyber-security',
    slug: 'cyber-security',
    number: '06',
    title: 'Cyber Security',
    shortTitle: 'Cyber Security',
    category: 'Defense & Compliance',
    tagline: 'Zero-trust defense, penetration testing, and continuous threat resilience.',
    summary:
      'Protect networks, cloud workloads, applications, and proprietary IP with proactive vulnerability assessments, endpoint hardening, and compliance readiness.',
    description:
      'Modern organizations face relentless credential, API, ransomware, and supply-chain threats. Ferrissoft Technologies Inc. builds defense-in-depth across your infrastructure, applications, and workforce—combining offensive security testing, VPN/VPA isolation, RBAC enforcement, and continuous vulnerability remediation.',
    icon: 'shield',
    accentHex: '#38bdf8',
    badgeText: 'Zero-Trust Ready',
    featuredStat: '24/7 Threat Posture & NDA IP Isolation',
    deliverables: [
      'Web, API & Network Penetration Testing (OWASP & NIST aligned)',
      'Zero-Trust Identity (SSO, MFA & Role-Based Access Governance)',
      'Firewall, VPN / Virtual Private Access & Endpoint Hardening',
      'Vulnerability Scanning & Automated Patch Orchestration',
      'Email Phishing Defense, DMARC/DKIM/SPF & DLP Policies',
      'Encrypted Offline & Cloud Disaster-Recovery Backup Architecture',
    ],
    capabilities: [
      'Application Security Audits',
      'Cloud Security Posture (AWS/Azure)',
      'SOC 2 / HIPAA / PCI-DSS Readiness',
      'NDA & Isolated Build Enclaves',
    ],
    techStack: ['OWASP ASVS', 'Zero-Trust IAM', 'SIEM Telemetry', 'SSL/TLS & WAF', 'Microsoft Defender', 'Cloudflare Zero Trust'],
    outcomes: [
      'Eliminate critical OWASP vulnerabilities prior to production release',
      'Enforce least-privilege access across servers, repositories, and endpoints',
      'Maintain audit-ready security documentation for US enterprise procurement',
    ],
    processSteps: [
      {
        phase: '01 / Audit',
        title: 'Attack-Surface & Risk Discovery',
        detail: 'Map external domains, APIs, cloud IAM permissions, and on-prem network entry points.',
      },
      {
        phase: '02 / Test',
        title: 'Manual & Automated Penetration Testing',
        detail: 'Validate auth flows, business logic, injection surfaces, and lateral movement paths.',
      },
      {
        phase: '03 / Harden',
        title: 'Remediation, Zero-Trust & Monitoring',
        detail: 'Deploy patches, MFA/SSO guardrails, WAF rules, and encrypted backup policies.',
      },
    ],
    faqs: [
      {
        question: 'How does Ferrissoft protect our intellectual property during engagements?',
        answer:
          'Every project operates under strict NDA/confidentiality agreements, role-gated password and server controls, Virtual Private Access (VPN), and physically isolated workstation policies upon request.',
      },
      {
        question: 'Can you secure both existing legacy apps and new builds?',
        answer:
          'Yes. We perform source-level and live-endpoint security reviews on legacy systems while embedding OWASP ASVS controls directly into new web, mobile, and cloud architectures.',
      },
    ],
  },
  {
    id: 'technical-support',
    slug: 'technical-support',
    number: '07',
    title: 'Technical Support',
    shortTitle: 'Technical Support',
    category: 'Managed Operations',
    tagline: '24/7 SLA-backed L1–L3 helpdesk, diagnostics, and proactive system care.',
    summary:
      'Responsive remote and onsite troubleshooting, application SLA maintenance, OS/network diagnostics, and continuous uptime monitoring.',
    description:
      'Downtime erodes team productivity and customer trust. Ferrissoft provides structured L1, L2, and L3 technical support backed by fast response times—covering desktop/network troubleshooting, server health, continuous application patching, and dedicated SLA escalation for growing US teams.',
    icon: 'headphones',
    accentHex: '#f59e0b',
    badgeText: '24/7 SLA Desk',
    featuredStat: 'Fast Hold Times & L1–L3 Escalation',
    deliverables: [
      '24/7 Multi-Tier Technical Helpdesk (L1 Workstation, L2 Network, L3 App)',
      'Proactive Server, Database & Application Uptime Monitoring',
      'Remote Troubleshooting, OS Patching & Peripheral/Router Diagnostics',
      'Application SLA Maintenance, Bug Fixes & Continuous Release Support',
      'Ticketing Workflows, Root-Cause Reports & Runbook Documentation',
      'Employee Onboarding Hardware & Account Troubleshooting',
    ],
    capabilities: [
      '24/7 Incident Triage',
      'Application Maintenance SLAs',
      'Network & Endpoint Diagnostics',
      'Root-Cause Resolution',
    ],
    techStack: ['Jira Service Mgmt', 'Zendesk / Freshdesk', 'RMM Monitoring', 'Windows & macOS', 'Linux Ops', 'SLA Dashboards'],
    outcomes: [
      'Dramatically shorten ticket resolution cycles with direct senior escalation',
      'Catch disk, SSL, memory, and service degradations before users notice',
      'Free internal product teams from reactive day-to-day support interruptions',
    ],
    processSteps: [
      {
        phase: '01 / Onboard',
        title: 'Asset Inventory & Escalation Matrix',
        detail: 'Catalog endpoints, apps, critical vendors, and define strict SLA response tiers.',
      },
      {
        phase: '02 / Monitor',
        title: 'Proactive Telemetry & Ticket Intake',
        detail: 'Enable continuous health checks alongside direct phone, email, and portal support.',
      },
      {
        phase: '03 / Resolve',
        title: 'Rapid Remediation & Monthly Reviews',
        detail: 'Deliver transparent SLA compliance reports and eliminate recurring root causes.',
      },
    ],
    faqs: [
      {
        question: 'Can Ferrissoft support both internal staff IT issues and live customer applications?',
        answer:
          'Yes. We offer dedicated IT helpdesk coverage for internal employees as well as L2/L3 engineering support for live customer-facing web and enterprise software.',
      },
      {
        question: 'How fast can tickets be escalated?',
        answer:
          'Critical production or network outages trigger immediate escalation to senior infrastructure and engineering leads under pre-agreed SLA thresholds.',
      },
    ],
  },
  {
    id: 'usa-client-solutions',
    slug: 'usa-client-solutions',
    number: '08',
    title: 'USA Client Solutions',
    shortTitle: 'USA Delivery',
    category: 'Onshore Governance',
    tagline: 'New Jersey leadership, US-timezone alignment, and flexible delivery models.',
    summary:
      'Headquartered in Lawrence Township, NJ—combining local US client account governance with flexible Fixed Cost, Dedicated Team, T&M, and BOT models.',
    description:
      'US organizations need accountability, transparent communication, and predictable cost structures—not timezone friction. Headquartered at 33 Fountayne Ln in Lawrence Township, New Jersey, Ferrissoft pairs direct US-based client leadership with vetted global engineering capacity under strict IP, NDA, and SLA guarantees.',
    icon: 'flag',
    accentHex: '#4f7cf7',
    badgeText: 'Lawrence Twp, NJ HQ',
    featuredStat: 'US Leadership + Global Delivery Scale',
    deliverables: [
      'Dedicated US Account Leadership & Business Consulting (Lawrence Township, NJ)',
      'US Time-Zone Aligned Engineering Standups & Executive Reporting',
      'Flexible Commercial Models: Fixed Scope, Dedicated Team, Hourly & BOT',
      'Hybrid On-Site, US-Managed & Global Delivery Center Execution',
      'Strict US-Aligned NDA, Confidentiality & IP Ownership Contracts',
      'Managed IT Retainers & Long-Term Strategic Technology Partnerships',
    ],
    capabilities: [
      'US-Timezone Delivery Alignment',
      'Build-Operate-Transfer (BOT)',
      'Dedicated Team Augmentation',
      'Fixed-Scope Project Governance',
    ],
    techStack: ['New Jersey HQ', 'SLA Governance', 'Agile Delivery', 'IP / NDA Protection', 'Dedicated Pods', 'Executive Reporting'],
    outcomes: [
      'Communicate directly with US-aligned leadership at (609) 712-2785',
      'Scale specialized engineering capacity rapidly without recruiting overhead',
      'Match engagement pricing to project certainty—Fixed, Dedicated, or Hourly',
    ],
    processSteps: [
      {
        phase: '01 / Align',
        title: 'US Discovery & Scope Architecture',
        detail: 'Clarify compliance requirements, budget guardrails, and target launch dates.',
      },
      {
        phase: '02 / Match',
        title: 'Model Selection (Fixed, Dedicated or Hybrid)',
        detail: 'Assign dedicated team capacity or milestone-driven delivery with clear KPIs.',
      },
      {
        phase: '03 / Govern',
        title: 'Weekly Demos & Continuous ROI Tracking',
        detail: 'Maintain full transparency on sprint velocity, security posture, and budget.',
      },
    ],
    faqs: [
      {
        question: 'Where is Ferrissoft Technologies Inc. located?',
        answer:
          'Our US office is located at 33 Fountayne Ln, Lawrence Township, NJ 08648. You can reach our US team directly at (609) 712-2785 or support@ferrissoft.com.',
      },
      {
        question: 'Which engagement and pricing models are available for US clients?',
        answer:
          'We support Fixed-Cost milestone projects, Dedicated Engineering Teams, Hourly / Time & Material retainers, Hybrid Client-Site + Global delivery, and Build-Operate-Transfer (BOT) setups.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServicePillar | undefined {
  if (!slug) return undefined;
  return SERVICE_PILLARS.find((service) => service.slug === slug);
}
