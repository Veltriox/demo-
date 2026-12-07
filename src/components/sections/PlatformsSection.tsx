import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Database,
  GraduationCap,
  Layers,
  Users,
} from 'lucide-react';
import { ENTERPRISE_PLATFORMS } from '@/data/platforms';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const WORKFLOW_COMPARISONS: Record<string, { before: string[]; after: string[]; flowSteps: string[] }> = {
  crm: {
    flowSteps: ['Lead Capture', 'Pipeline Routing', 'ERP & Billing Sync'],
    before: [
      'Leads scattered across inbox threads and spreadsheets',
      'Sales teams disconnected from billing & customer support tickets',
      'Manual follow-up gaps causing trial churn',
    ],
    after: [
      'Centralized customer database capturing every inbound touchpoint',
      'Front-office sales synced directly with back-office ERP & invoicing',
      'Automated follow-up workflows and live conversion visibility',
    ],
  },
  erp: {
    flowSteps: ['Shared SQL Core', 'Inventory & Stock Alerts', 'Automated Ledger'],
    before: [
      'Finance, inventory, and manufacturing operating on separate databases',
      'Delayed reconciliation and manual billing errors',
      'Limited cross-department operational visibility',
    ],
    after: [
      'Single shared transactional database across all business units',
      'Automated billing, procurement, and real-time inventory alerts',
      'Data-driven oversight across finance, projects, and HR',
    ],
  },
  hrms: {
    flowSteps: ['Applicant Funnel', 'Attendance & Vault', 'Performance Cycles'],
    before: [
      'Manual candidate tracking and fragmented employee files',
      'Disconnected attendance logs and leave approvals',
      'Ad-hoc performance appraisals and training records',
    ],
    after: [
      'Unified applicant-to-onboarding recruitment pipeline',
      'Centralized employee records, attendance & project tracking',
      'Structured compensation, appraisal, and training workflows',
    ],
  },
  ims: {
    flowSteps: ['Master Branch Admin', 'Student & Fee Portal', 'Automated SMS Alerts'],
    before: [
      'Independent branch records without master-admin oversight',
      'Manual fee follow-ups and paper library logs',
      'Delayed communication with students and faculty',
    ],
    after: [
      'Master admin governance across all training branches',
      'Automated SMS fee/admission reminders & individual student logins',
      'Integrated library circulation, payroll, and ticketing portals',
    ],
  },
  pos: {
    flowSteps: ['Barcode Terminal', 'Kitchen & Receipt Print', 'Multi-Store Stock Sync'],
    before: [
      'Inconsistent pricing across franchise or multi-site retail stores',
      'Manual cash-register errors and stock blind spots',
      'Slow order handoffs between front desk and back kitchen',
    ],
    after: [
      'Centralized digital product catalog syncing prices across stores',
      'Fast barcode checkout with automated inventory deduction',
      'Direct front-desk-to-kitchen order printing & staff PIN tracking',
    ],
  },
};

function SuiteIcon({ id }: { id: string }) {
  switch (id) {
    case 'crm':
      return <Users className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'erp':
      return <Database className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'hrms':
      return <Layers className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'ims':
      return <GraduationCap className="h-4 w-4 text-blue-400" aria-hidden="true" />;
    case 'pos':
    default:
      return <CreditCard className="h-4 w-4 text-blue-400" aria-hidden="true" />;
  }
}

export function PlatformsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>(ENTERPRISE_PLATFORMS[0].id);
  const [compareMode, setCompareMode] = useState<'after' | 'before'>('after');
  const lastBandRef = useRef<number>(0);
  const reducedMotion = useReducedMotionPref();
  const { openDrawer } = useInquiryDrawer();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion || window.innerWidth < 1280) return;
    const band = Math.min(
      ENTERPRISE_PLATFORMS.length - 1,
      Math.max(0, Math.floor(latest * ENTERPRISE_PLATFORMS.length))
    );
    if (band !== lastBandRef.current) {
      lastBandRef.current = band;
      setSelectedId(ENTERPRISE_PLATFORMS[band].id);
    }
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], [-24, 36]);

  const activeIdx = ENTERPRISE_PLATFORMS.findIndex((p) => p.id === selectedId);
  const active = ENTERPRISE_PLATFORMS[activeIdx >= 0 ? activeIdx : 0];
  const workflow = WORKFLOW_COMPARISONS[active.id] ?? WORKFLOW_COMPARISONS.crm;

  return (
    <section
      data-nav-theme="dark"
      aria-label="Enterprise software platforms"
      className="relative border-t border-white/15 bg-[#08090C] text-white"
    >
      <div ref={trackRef} className="relative xl:min-h-[250vh]">
        <div className="relative overflow-hidden xl:sticky xl:top-16 xl:h-[calc(100svh-4rem)]">
          {/* Moving Subtle Architectural Photography Backdrop */}
          <motion.div
            aria-hidden="true"
            style={reducedMotion ? undefined : { scale: bgScale, y: bgY }}
            className="pointer-events-none absolute inset-0"
          >
            <img
              src="/images/cinematic-horizon.jpg"
              alt=""
              className="h-full w-full object-cover object-center opacity-20"
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090C] via-[#08090C]/85 to-[#08090C]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-grid opacity-50" />

          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-16 xl:flex xl:h-full xl:flex-col xl:overflow-hidden xl:py-4">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <SectionHeader
                tone="dark"
                eyebrow="CHAPTER // 04 · ENTERPRISE SUITES"
                title="Five Working Platforms."
                emphasis="Synchronized in Real Time."
                description="Scroll smoothly through all five suites—or select directly—to inspect live operational execution."
              />

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-slate-400">
                  SUITE 0{activeIdx + 1} / 05
                </span>
                <ActionButton to="/platforms" variant="secondary" className="px-5 py-2 text-xs uppercase tracking-wider">
                  Compare All 5
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ActionButton>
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

            <div className="mt-7 border border-white/15 bg-[#0C0E14]/95 backdrop-blur-sm lg:grid lg:grid-cols-12 xl:min-h-0 xl:flex-1">
              <div
                className="divide-y divide-white/10 border-b border-white/15 bg-[#08090C]/80 lg:col-span-4 lg:border-b-0 lg:border-r"
                role="tablist"
                aria-label="Enterprise software platforms"
              >
                {ENTERPRISE_PLATFORMS.map((platform, idx) => {
                  const isSelected = platform.id === active.id;
                  return (
                    <button
                      key={platform.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(platform.id)}
                      className={`relative flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left transition-colors xl:py-3 ${
                        isSelected
                          ? 'bg-[#111622] text-white'
                          : 'text-slate-400 hover:bg-[#0D111A] hover:text-white'
                      }`}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-1 bg-blue-500"
                        />
                      )}
                      <div className="pr-3">
                        <span className="font-mono text-[11px] font-bold text-blue-400 tabular-nums">
                          SUITE // 0{idx + 1}
                        </span>
                        <span className="mt-0.5 block font-display text-base font-bold uppercase text-white">
                          {platform.name}
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-400">
                          {platform.subtitle}
                        </span>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-blue-400' : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="p-6 sm:p-8 lg:col-span-8 xl:w-[116.3%] xl:origin-top xl:scale-[0.86] xl:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6 xl:space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-4">
                      <div>
                        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-blue-400 uppercase">
                          <SuiteIcon id={active.id} />
                          <span>{active.code}</span>
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                          {active.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => openDrawer(active.name)}
                        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 bg-white px-5 py-2 font-mono text-xs font-semibold text-[#08090C] uppercase transition-colors hover:bg-slate-200"
                      >
                        Request Demo
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                      {active.summary}
                    </p>

                    <div className="grid grid-cols-1 divide-y divide-white/12 border border-white/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                      {workflow.flowSteps.map((step, i) => (
                        <div key={step} className="bg-[#08090C] px-4 py-3 xl:px-3 xl:py-2.5">
                          <p className="font-mono text-[10px] font-bold text-blue-400 uppercase">
                            STAGE 0{i + 1}
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-white uppercase">{step}</p>
                        </div>
                      ))}
                    </div>

                    <div className="border border-white/12 bg-[#08090C]/90 p-5 xl:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-3.5">
                        <span className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                          OPERATIONAL TRANSFORMATION
                        </span>
                        <div className="inline-flex border border-white/15 bg-[#0C0E14] p-0.5 text-xs">
                          <button
                            type="button"
                            onClick={() => setCompareMode('before')}
                            className={`cursor-pointer px-3.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                              compareMode === 'before'
                                ? 'bg-white text-[#08090C]'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Legacy Silos
                          </button>
                          <button
                            type="button"
                            onClick={() => setCompareMode('after')}
                            className={`cursor-pointer px-3.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                              compareMode === 'after'
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            Active {active.name}
                          </button>
                        </div>
                      </div>

                      <ul className="mt-3.5 space-y-2.5">
                        {(compareMode === 'after' ? workflow.after : workflow.before).map((line) => (
                          <li key={line} className="flex items-start gap-2.5 text-sm text-slate-200">
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                compareMode === 'after' ? 'text-blue-400' : 'text-slate-500'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-white/12 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center">
                      <span className="inline-flex items-center gap-2 font-medium text-white">
                        <Building2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        <span>Industries: {active.industries.join(' · ')}</span>
                      </span>
                      <Link
                        to={`/services/${active.relatedServiceSlug}`}
                        className="font-mono font-semibold text-blue-400 uppercase hover:text-white"
                      >
                        Architecture Details →
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
