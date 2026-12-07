import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_PILLARS, type ServicePillar } from '@/data/services';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

interface WorkingWorkflowMeta {
  trigger: string;
  executionMode: string;
  outputLabel: string;
}

const WORKING_FLOW_MAP: Record<string, WorkingWorkflowMeta> = {
  'software-web-development': {
    trigger: 'Manual spreadsheets, aging ASP.NET/PHP apps, or unbuilt product ideas',
    executionMode: 'Interactive UI prototypes → Agile React/.NET/Node sprints → Automated QA suites',
    outputLabel: 'Fast, maintainable Web, Mobile (iOS/Android) & Enterprise Portals in production',
  },
  'crm-solutions': {
    trigger: 'Lead leakage across disconnected email threads, billing & CRM silos',
    executionMode: 'Sales stage mapping → Salesforce/HubSpot/Custom CRM workflows → ERP integration',
    outputLabel: 'Unified 360° customer lifecycle with automated lead routing & conversion analytics',
  },
  'it-consulting-infrastructure': {
    trigger: 'Office Wi-Fi dead zones, single-ISP outages & fragmented legacy servers',
    executionMode: 'Floor-plan RF survey → VLAN/Dual-WAN router tuning → Hybrid AWS/Azure cutover',
    outputLabel: 'High-throughput campus networking, predictable latency & redundant cloud topologies',
  },
  'digital-marketing-seo': {
    trigger: 'Invisible search rankings, high ad CPA & unattributed website traffic',
    executionMode: 'Technical SEO crawl fixes → High-intent Google/LinkedIn PPC → GA4 funnel tuning',
    outputLabel: 'Compounding organic search equity, qualified lead flow & protected brand reputation',
  },
  'software-tools-setup': {
    trigger: 'Shadow IT, duplicate SaaS licenses & disorganized shared folders',
    executionMode: 'Tenant audit → Zero-loss M365/Workspace email migration → Entra/Okta SSO rollout',
    outputLabel: 'Standardized SharePoint intranets, clean permissions & day-one staff enablement',
  },
  'cyber-security': {
    trigger: 'Unverified API endpoints, credential exposure & enterprise compliance gaps',
    executionMode: 'Attack-surface discovery → OWASP penetration testing → Zero-Trust IAM & patching',
    outputLabel: 'Audit-ready SOC 2/HIPAA posture, isolated build enclaves & encrypted continuity backups',
  },
  'technical-support': {
    trigger: 'Productivity-killing ticket queues & slow incident escalation during outages',
    executionMode: 'Asset inventory & RMM telemetry → L1/L2 triage → Direct senior L3 engineer resolution',
    outputLabel: '24/7 SLA responsiveness, proactive patching & measurable uptime peace of mind',
  },
  'usa-client-solutions': {
    trigger: 'Offshore timezone friction, unclear scope accountability & hiring delays',
    executionMode: 'NJ HQ discovery → Fixed/Dedicated/T&M/BOT pod match → Weekly executive demos',
    outputLabel: 'US-aligned engineering capacity across 10+ countries with strict NDA/IP protection',
  },
};

function ActiveWorkingCard({
  service,
  onBook,
}: {
  service: ServicePillar;
  onBook: () => void;
}) {
  const flow = WORKING_FLOW_MAP[service.slug] ?? WORKING_FLOW_MAP['software-web-development'];

  return (
    <div className="th-card th-border relative overflow-hidden border p-5 sm:p-6">
      <span
        aria-hidden="true"
        className="th-accent-bg absolute inset-x-0 top-0 h-[3px]"
      />

      <div className="th-border relative flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <div className="flex items-center gap-3">
          <span className="th-inset th-border th-accent flex h-11 w-11 shrink-0 items-center justify-center border">
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </span>
          <div>
            <p className="th-accent font-mono text-xs font-semibold tracking-wider uppercase">
              WORKING CARD // {service.number} OF 08 · {service.category}
            </p>
            <h3 className="th-ink mt-0.5 font-display text-2xl font-bold uppercase sm:text-[1.7rem]">
              {service.title}
            </h3>
          </div>
        </div>
      </div>

      {/* 3-Stage Working Flow */}
      <div className="th-border th-divide mt-4 grid grid-cols-1 divide-y border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="th-inset p-3.5">
          <p className="th-muted font-mono text-[10px] font-bold tracking-wider uppercase">
            01 // TRIGGER INPUT
          </p>
          <p className="th-ink-2 mt-1.5 text-xs leading-5">{flow.trigger}</p>
        </div>

        <div className="th-accent-soft p-3.5">
          <p className="th-accent font-mono text-[10px] font-bold tracking-wider uppercase">
            02 // LIVE EXECUTION
          </p>
          <p className="th-ink mt-1.5 text-xs leading-5 font-semibold">
            {flow.executionMode}
          </p>
        </div>

        <div className="th-inset p-3.5">
          <p className="font-mono text-[10px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
            03 // PRODUCTION OUTPUT
          </p>
          <p className="th-ink-2 mt-1.5 text-xs leading-5">{flow.outputLabel}</p>
        </div>
      </div>

      {/* Compact Core Deliverables */}
      <div className="mt-4">
        <p className="th-muted font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
          CORE DELIVERABLES
        </p>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {service.deliverables.slice(0, 4).map((del) => (
            <div
              key={del}
              className="th-inset th-border th-ink-2 flex items-start gap-2.5 border p-2.5 text-xs leading-snug"
            >
              <CheckCircle2
                className="th-accent mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{del}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="th-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="hidden flex-wrap gap-1.5 font-mono text-[11px] xl:flex">
          {service.techStack.slice(0, 3).map((t) => (
            <span key={t} className="th-inset th-border th-muted border px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="th-ink inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-semibold uppercase hover:text-[var(--accent-primary)]"
          >
            <span>Full Brief</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onBook}
            className="th-btn-primary inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm px-5 py-2 font-mono text-xs font-bold tracking-wider uppercase transition-opacity"
          >
            <span>Start {service.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ServicesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const { openDrawer } = useInquiryDrawer();

  const activeService = SERVICE_PILLARS[activeIdx] ?? SERVICE_PILLARS[0];

  return (
    <section
      id="services-pillars"
      aria-label="Eight working service cards"
      className="th-band th-border border-t py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="CHAPTER // 03 · SPECIALIST PRACTICES"
            title="Eight Practices."
            emphasis="Organized to Execute."
            description="Select any of our eight core disciplines on the left to inspect its complete operational workflow and deliverables on the right."
          />

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="th-muted font-mono text-xs">
              CARD {activeService.number} / 08
            </span>
            <Link
              to="/services"
              className="th-btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-sm px-4 py-2 font-mono text-xs font-semibold uppercase"
            >
              <span>All 8 Pages</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Clean 2-Column Interactive Layout Fitting Comfortably Above Section Bottom */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div
            className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
            role="tablist"
            aria-label="Eight Ferrissoft service pillars"
          >
            {SERVICE_PILLARS.map((svc, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-left transition-all ${
                    isActive
                      ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)] border-[var(--accent-bright)] lg:translate-x-1'
                      : 'th-card th-border th-ink hover:border-[var(--accent-primary)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isActive ? 'text-blue-300' : 'th-accent'
                      }`}
                    >
                      {svc.number}
                    </span>
                    <span className="truncate font-display text-xs font-bold uppercase sm:text-sm">
                      {svc.title}
                    </span>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'th-muted'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <ActiveWorkingCard
                  service={activeService}
                  onBook={() => openDrawer(activeService.title)}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
