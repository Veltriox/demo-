import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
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
    <div className="relative overflow-hidden border border-white/15 bg-[#0C0E14] p-6 sm:p-8 xl:p-5">
      {/* Top Jewel Indicator Strip */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px]"
        style={{ backgroundColor: service.accentHex }}
      />

      {/* Oversized Subtle Architectural Watermark Numeral */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-2 font-display text-[6.5rem] font-bold leading-none text-white/[0.035] select-none sm:text-[8rem]"
      >
        {service.number}
      </span>

      <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
        <div className="flex items-center gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 bg-[#08090C]"
            style={{ color: service.accentHex }}
          >
            <ServiceIcon name={service.icon} className="h-5 w-5" />
          </span>
          <div>
            <p
              className="font-mono text-xs font-semibold tracking-wider uppercase"
              style={{ color: service.accentHex }}
            >
              WORKING CARD // {service.number} OF 08 · {service.category}
            </p>
            <h3 className="mt-0.5 font-display text-2xl font-bold uppercase text-white sm:text-[1.85rem]">
              {service.title}
            </h3>
          </div>
        </div>
      </div>

      {/* Sharp 1px Divided 3-Stage Operational Pipeline */}
      <div className="mt-6 grid grid-cols-1 divide-y divide-white/12 border border-white/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 xl:mt-4">
        <div className="bg-[#08090C] p-4">
          <p className="font-mono text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            01 // TRIGGER INPUT
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">{flow.trigger}</p>
        </div>

        <div className="bg-[#111622] p-4">
          <p className="font-mono text-[10px] font-bold tracking-wider text-blue-400 uppercase">
            02 // LIVE EXECUTION
          </p>
          <p className="mt-2 text-xs leading-relaxed font-semibold text-white">
            {flow.executionMode}
          </p>
        </div>

        <div className="bg-[#08090C] p-4">
          <p className="font-mono text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
            03 // PRODUCTION OUTPUT
          </p>
          <p className="mt-2 text-xs leading-relaxed text-emerald-100">{flow.outputLabel}</p>
        </div>
      </div>

      {/* Execution Deliverables Matrix */}
      <div className="mt-6 xl:mt-4">
        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
          CORE DELIVERABLES
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {service.deliverables.slice(0, 4).map((del) => (
            <div
              key={del}
              className="flex items-start gap-2.5 border border-white/[0.08] bg-[#08090C] p-3 text-xs leading-snug text-slate-200"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: service.accentHex }}
                aria-hidden="true"
              />
              <span>{del}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stack + Precision Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 xl:mt-4 xl:pt-4">
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-slate-300">
          {service.techStack.slice(0, 4).map((t) => (
            <span key={t} className="border border-white/12 bg-[#08090C] px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-mono text-xs font-semibold text-slate-200 uppercase hover:text-blue-400"
          >
            <span>Full Brief</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onBook}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 bg-white px-5 py-2 font-mono text-xs font-bold tracking-wider text-[#08090C] uppercase transition-colors hover:bg-slate-200"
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
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const lastBandRef = useRef(0);
  const reducedMotion = useReducedMotionPref();
  const { openDrawer } = useInquiryDrawer();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion || window.innerWidth < 1280) return;
    const band = Math.min(
      SERVICE_PILLARS.length - 1,
      Math.max(0, Math.floor(latest * SERVICE_PILLARS.length))
    );
    if (band !== lastBandRef.current) {
      lastBandRef.current = band;
      setActiveIdx(band);
    }
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.125, 1]);
  const activeService = SERVICE_PILLARS[activeIdx] ?? SERVICE_PILLARS[0];

  return (
    <section
      id="services-pillars"
      data-nav-theme="dark"
      aria-label="Eight working service cards"
      className="bg-[#08090C] text-white"
    >
      <div ref={trackRef} className="relative xl:min-h-[340vh]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-16 xl:sticky xl:top-16 xl:flex xl:h-[calc(100svh-4rem)] xl:flex-col xl:overflow-hidden xl:py-4">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeader
              tone="dark"
              eyebrow="CHAPTER // 03 · WORKING ENGINE"
              title="Eight Practices."
              emphasis="Shifting With Your Scroll."
              description="Scroll or select any practice row to inspect trigger inputs, live execution sprints, and verified deliverables."
            />

            <div className="flex items-center gap-3 self-start lg:self-auto">
              <span className="font-mono text-xs text-slate-400">
                CARD {activeService.number} / 08
              </span>
              <Link
                to="/services"
                className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 bg-[#0C0E14] px-4 py-2 font-mono text-xs font-semibold text-white uppercase hover:border-blue-400"
              >
                <span>All 8 Pages</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {!reducedMotion && (
            <div className="mt-6 hidden h-[2px] w-full overflow-hidden bg-white/10 lg:block">
              <motion.div
                style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
                className="h-full w-full bg-blue-500"
              />
            </div>
          )}

          {/* Split Sharp Architectural Index + Live Working Card */}
          <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start xl:min-h-0 xl:flex-1">
            <div
              className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-1 lg:gap-1 xl:content-start"
              role="tablist"
              aria-label="Working service cards"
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
                      className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-all sm:px-4 xl:py-2 ${
                      isActive
                        ? 'border-blue-500 bg-[#0E131E] lg:translate-x-1.5'
                        : 'border-white/10 bg-[#0B0D13] opacity-75 hover:border-white/30 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="font-mono text-xs font-bold tabular-nums"
                        style={{ color: isActive ? svc.accentHex : '#64748b' }}
                      >
                        {svc.number}
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate font-display text-xs font-bold uppercase text-white sm:text-sm">
                          {svc.title}
                        </span>
                      </div>
                    </div>

                    <span
                      className="hidden h-2 w-2 shrink-0 lg:block"
                      style={{
                        backgroundColor: isActive ? svc.accentHex : 'rgba(100,116,139,0.35)',
                      }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 xl:w-[116.3%] xl:origin-top xl:scale-[0.86]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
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
      </div>
    </section>
  );
}
