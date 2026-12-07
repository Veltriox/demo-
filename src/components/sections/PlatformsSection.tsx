import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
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
      return <Users className="th-accent h-4 w-4" aria-hidden="true" />;
    case 'erp':
      return <Database className="th-accent h-4 w-4" aria-hidden="true" />;
    case 'hrms':
      return <Layers className="th-accent h-4 w-4" aria-hidden="true" />;
    case 'ims':
      return <GraduationCap className="th-accent h-4 w-4" aria-hidden="true" />;
    case 'pos':
    default:
      return <CreditCard className="th-accent h-4 w-4" aria-hidden="true" />;
  }
}

export function PlatformsSection() {
  const [selectedId, setSelectedId] = useState<string>(ENTERPRISE_PLATFORMS[0].id);
  const [compareMode, setCompareMode] = useState<'after' | 'before'>('after');
  const reducedMotion = useReducedMotionPref();
  const { openDrawer } = useInquiryDrawer();

  const activeIdx = ENTERPRISE_PLATFORMS.findIndex((p) => p.id === selectedId);
  const active = ENTERPRISE_PLATFORMS[activeIdx >= 0 ? activeIdx : 0];
  const workflow = WORKFLOW_COMPARISONS[active.id] ?? WORKFLOW_COMPARISONS.crm;

  return (
    <section
      aria-label="Enterprise software platforms"
      className="th-page th-border border-t py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="CHAPTER // 04 · ENTERPRISE SUITES"
            title="Five Unified Platforms."
            emphasis="Tailored to Operations."
            description="Select any platform suite on the left to inspect its core modules, workflow stages, and operational improvements on the right."
          />

          <div className="flex items-center gap-3">
            <span className="th-muted font-mono text-xs font-semibold">
              SUITE 0{activeIdx + 1} / 05
            </span>
            <ActionButton to="/platforms" variant="secondary" className="px-5 py-2 text-xs uppercase tracking-wider">
              Compare All 5
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ActionButton>
          </div>
        </div>

        {/* Clean Two-Column Layout Fitting Complete Card Above Bottom Edge */}
        <div className="th-card th-border mt-8 border lg:grid lg:grid-cols-12">
          <div
            className="th-inset th-border th-divide divide-y border-b lg:col-span-4 lg:border-b-0 lg:border-r"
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
                  className={`relative flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                      : 'th-ink hover:bg-[var(--surface-card)]'
                  }`}
                >
                  <div className="pr-3">
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        isSelected ? 'text-blue-300' : 'th-accent'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="mt-0.5 block font-display text-sm font-bold uppercase sm:text-base">
                      {platform.name}
                    </span>
                    <span
                      className={`mt-0.5 block text-xs ${
                        isSelected ? 'text-white/75' : 'th-muted'
                      }`}
                    >
                      {platform.subtitle}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-white' : 'th-muted'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-6 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <div className="th-border flex flex-wrap items-start justify-between gap-3 border-b pb-3.5">
                  <div>
                    <p className="th-accent inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider uppercase">
                      <SuiteIcon id={active.id} />
                      <span>{active.code}</span>
                    </p>
                    <h3 className="th-ink mt-1 font-display text-2xl font-bold uppercase sm:text-[1.75rem]">
                      {active.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => openDrawer(active.name)}
                    className="th-btn-primary inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm px-5 py-2 font-mono text-xs font-semibold uppercase"
                  >
                    Request Demo
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p className="th-ink-2 text-sm leading-6 sm:text-base">{active.summary}</p>

                <div className="th-border th-divide grid grid-cols-1 divide-y border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {workflow.flowSteps.map((step, i) => (
                    <div key={step} className="th-inset px-3.5 py-2.5">
                      <p className="th-accent font-mono text-[10px] font-bold uppercase">
                        STAGE 0{i + 1}
                      </p>
                      <p className="th-ink mt-0.5 text-xs font-bold uppercase">{step}</p>
                    </div>
                  ))}
                </div>

                <div className="th-inset th-border border p-4">
                  <div className="th-border flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                    <span className="th-muted font-mono text-xs font-semibold tracking-wider uppercase">
                      OPERATIONAL TRANSFORMATION
                    </span>
                    <div className="th-card th-border inline-flex border p-0.5 text-xs">
                      <button
                        type="button"
                        onClick={() => setCompareMode('before')}
                        className={`cursor-pointer px-3.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                          compareMode === 'before'
                            ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                            : 'th-muted hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        Legacy Silos
                      </button>
                      <button
                        type="button"
                        onClick={() => setCompareMode('after')}
                        className={`cursor-pointer px-3.5 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
                          compareMode === 'after'
                            ? 'th-accent-bg'
                            : 'th-muted hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        Active {active.name}
                      </button>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-2">
                    {(compareMode === 'after' ? workflow.after : workflow.before)
                      .slice(0, 3)
                      .map((line) => (
                        <li key={line} className="th-ink-2 flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              compareMode === 'after' ? 'th-accent' : 'th-muted'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="th-border th-muted flex flex-col justify-between gap-3 border-t pt-3.5 text-xs sm:flex-row sm:items-center">
                  <span className="th-ink inline-flex items-center gap-2 font-medium">
                    <Building2 className="th-accent h-4 w-4" aria-hidden="true" />
                    <span>Industries: {active.industries.join(' · ')}</span>
                  </span>
                  <Link
                    to={`/services/${active.relatedServiceSlug}`}
                    className="th-accent font-mono font-semibold uppercase hover:underline"
                  >
                    Architecture Details →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
