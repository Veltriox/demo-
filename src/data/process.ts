export interface SdlcPhase {
  step: string;
  title: string;
  summary: string;
  artifacts: string[];
}

export interface IpControl {
  title: string;
  detail: string;
}

export interface EngagementModel {
  id: string;
  name: string;
  bestFor: string;
  description: string;
  highlights: string[];
}

export const SDLC_PHASES: SdlcPhase[] = [
  {
    step: '01',
    title: 'Requirement & Risk Discovery',
    summary:
      'Deep stakeholder interviews, feasibility analysis, compliance scoping, and clear budget/timeline framing before writing code.',
    artifacts: ['Scope & Architecture Brief', 'Threat & Risk Checklist', 'Milestone Plan'],
  },
  {
    step: '02',
    title: 'Iterative Prototyping & UI Design',
    summary:
      'Instead of rigid waterfall lock-in, we validate interactive prototypes and database models early so stakeholders shape the exact experience.',
    artifacts: ['Interactive UI Prototypes', 'Normalized Data Schema', 'API Contracts'],
  },
  {
    step: '03',
    title: 'Secure Engineering Sprints',
    summary:
      'Modular frontend, API, cloud, and CRM engineering built with OWASP ASVS security controls, version control, and continuous demos.',
    artifacts: ['Type-Safe Source Code', 'Automated Build Pipeline', 'Weekly Sprint Builds'],
  },
  {
    step: '04',
    title: 'QA & Security Verification',
    summary:
      'Dedicated QA & security verification spanning manual edge-case testing, automated test suites, performance profiling, and VAPT checks.',
    artifacts: ['QA Validation Report', 'Core Web Vitals Audit', 'Security Sign-Off'],
  },
  {
    step: '05',
    title: 'Production Launch & 24/7 SLA Care',
    summary:
      'Zero-downtime deployment followed by proactive monitoring, patching, SEO/analytics telemetry, and 24/7 technical support.',
    artifacts: ['Runbooks & Handover', 'Uptime & SLA Telemetry', 'Continuous Evolution'],
  },
];

export const IP_PROTECTION_CONTROLS: IpControl[] = [
  {
    title: 'Strict NDA & Confidentiality Governance',
    detail: 'All engineers and consultants execute binding confidentiality and intellectual property assignment contracts prior to onboarding.',
  },
  {
    title: 'Role-Based Password & Server Access',
    detail: 'Production credentials and server environments are restricted strictly to authorized administrators under least-privilege RBAC.',
  },
  {
    title: 'Virtual Private Access (VPN / VPA)',
    detail: 'Encrypted tunnels protect all traffic between engineering workstations and client servers against unauthorized interception.',
  },
  {
    title: 'Isolated Workstation Enclaves',
    detail: 'For regulated projects, approved personnel operate on physically separated, continuously scanned systems with external media locked.',
  },
  {
    title: 'Licensed Tooling & Malware Defense',
    detail: 'Continuous endpoint protection, licensed enterprise software, and code-level security reviews guard against trojans and supply-chain risks.',
  },
  {
    title: 'Encrypted Offline Backup & Purge Control',
    detail: 'Versioned offline backups ensure business continuity during delivery and can be permanently purged upon client sign-off.',
  },
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'dedicated-team',
    name: 'Dedicated Team',
    bestFor: 'Long-term product roadmaps, evolving platforms & ongoing scale',
    description:
      'Gain direct oversight over vetted developers, cybersecurity specialists, and QA engineers who embed inside your workflow and accumulate deep domain knowledge.',
    highlights: [
      'Direct selection & daily alignment with your product leads',
      'Seamless knowledge retention across sprints and releases',
      'Predictable monthly capacity without local recruiting delays',
    ],
  },
  {
    id: 'fixed-cost',
    name: 'Fixed Cost',
    bestFor: 'Well-defined builds, website redesigns, CRM setups & security audits',
    description:
      'Clear milestone-based scope, upfront proposal pricing, structured acceptance criteria, and predictable delivery schedules tied to client sign-off.',
    highlights: [
      'Guaranteed budget predictability from kickoff to launch',
      'Phased milestone reviews tied to concrete deliverables',
      'Ideal for corporate websites, CRM implementations & audits',
    ],
  },
  {
    id: 'time-material',
    name: 'Time & Material / Hourly',
    bestFor: 'Agile exploration, rapid prototyping & evolving R&D requirements',
    description:
      'Flexible capacity billed strictly on verified engineering or consulting hours—allowing product priorities to pivot dynamically as market feedback arrives.',
    highlights: [
      'Modify features and priorities sprint-by-sprint without change orders',
      'Pay strictly for logged hours across specialized roles',
      'Transparent weekly burn & velocity reporting',
    ],
  },
  {
    id: 'bot-hybrid',
    name: 'Hybrid & Build-Operate-Transfer',
    bestFor: 'Enterprises combining US oversight with scalable global pods',
    description:
      'Pair US account governance (on-site or NJ-aligned) with dedicated global engineering infrastructure, with optional full team transfer as you scale.',
    highlights: [
      'Mix on-site US consulting with 24/7 global execution velocity',
      'Lower operational overhead and accelerated time-to-market',
      'Option to transition established pods into your own captive center',
    ],
  },
];
