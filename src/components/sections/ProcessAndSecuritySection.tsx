import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FolderLock,
  HardDriveDownload,
  Network,
} from 'lucide-react';
import { IP_PROTECTION_CONTROLS, SDLC_PHASES } from '@/data/process';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ActionButton } from '@/components/ui/ActionButton';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const SECURITY_CATEGORIES = [
  {
    id: 'nda',
    label: '01 / IP & Legal Governance',
    title: 'Contractual Confidentiality & Role Isolation',
    controlIndices: [0, 1],
  },
  {
    id: 'enclave',
    label: '02 / Access & Workstation Enclaves',
    title: 'Encrypted Tunnels & Segmented Environments',
    controlIndices: [2, 3],
  },
  {
    id: 'continuity',
    label: '03 / Licensing & Backup Purge',
    title: 'Verified Tooling & Client-Controlled Retention',
    controlIndices: [4, 5],
  },
];

export function ProcessAndSecuritySection() {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [activeSecurityCat, setActiveSecurityCat] = useState<string>('nda');
  const reducedMotion = useReducedMotionPref();

  const currentGate = SDLC_PHASES[activePhase] ?? SDLC_PHASES[0];
  const activeCategory =
    SECURITY_CATEGORIES.find((c) => c.id === activeSecurityCat) ?? SECURITY_CATEGORIES[0];

  return (
    <>
      {/* Section 05: Engineering Methodology */}
      <section
        aria-label="Engineering methodology"
        className="th-band th-border border-t py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="CHAPTER // 05 · DELIVERY METHODOLOGY"
              title="Five Engineering Gates."
              emphasis="Verified at Every Turn."
              description="Select any stage below to inspect sprint artifacts, QA verification checks, and production handover deliverables."
            />

            <div className="flex items-center gap-3">
              <span className="th-muted font-mono text-xs">
                GATE {currentGate.step} / 05
              </span>
              <ActionButton to="/process" variant="secondary" className="px-5 py-2 text-xs uppercase tracking-wider">
                Full Specs
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ActionButton>
            </div>
          </div>

          <div
            className="th-border th-divide mt-8 grid grid-cols-1 divide-y border lg:grid-cols-5 lg:divide-x lg:divide-y-0"
            role="tablist"
            aria-label="Engineering delivery gates"
          >
            {SDLC_PHASES.map((phase, idx) => {
              const selected = idx === activePhase;
              return (
                <button
                  key={phase.step}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActivePhase(idx)}
                  className={`cursor-pointer p-4 text-left transition-colors ${
                    selected
                      ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                      : 'th-card th-ink hover:bg-[var(--surface-inset)]'
                  }`}
                >
                  <p
                    className={`font-mono text-xs font-bold tabular-nums ${
                      selected ? 'text-blue-300' : 'th-accent'
                    }`}
                  >
                    GATE // {phase.step}
                  </p>
                  <p className="mt-1.5 font-display text-sm font-bold uppercase">
                    {phase.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGate.step}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="th-card th-border border p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-7">
                    <p className="th-accent font-mono text-xs font-semibold tracking-wider uppercase">
                      ACTIVE PHASE // {currentGate.step} OF 05
                    </p>
                    <h3 className="th-ink font-display text-2xl font-bold uppercase sm:text-3xl">
                      {currentGate.title}
                    </h3>
                    <p className="th-ink-2 text-sm leading-relaxed sm:text-base">
                      {currentGate.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5 lg:col-span-5">
                    <p className="th-accent font-mono text-[11px] font-semibold tracking-wider uppercase">
                      VERIFIED GATE OUTPUTS
                    </p>
                    <div className="space-y-2">
                      {currentGate.artifacts.map((art) => (
                        <div
                          key={art}
                          className="th-inset th-border th-ink flex items-center gap-3 border px-4 py-3 text-xs font-semibold tracking-wide uppercase"
                        >
                          <CheckCircle2 className="th-accent h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{art}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Section 06: Security & Data Privacy */}
      <section
        aria-label="Security and data privacy"
        className="th-page th-border border-t py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeader
                eyebrow="CHAPTER // 06 · SECURITY & IP PRIVACY"
                title="Confidentiality Built Into"
                emphasis="Every Architecture."
                description="Clean operational boundaries protect your source code, credentials, and business data across every engagement."
              />

              <div
                className="th-border th-divide divide-y border"
                role="tablist"
                aria-label="Security governance categories"
              >
                {SECURITY_CATEGORIES.map((cat) => {
                  const selected = cat.id === activeSecurityCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSecurityCat(cat.id)}
                      className={`w-full cursor-pointer p-4 text-left transition-colors ${
                        selected
                          ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                          : 'th-card th-ink hover:bg-[var(--surface-band)]'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs font-semibold tracking-wider uppercase ${
                          selected ? 'text-blue-300' : 'th-accent'
                        }`}
                      >
                        {cat.label}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold uppercase">
                        {cat.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="th-card th-border border p-6">
                <p className="th-muted font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                  DATA &amp; IP ISOLATION PIPELINE
                </p>

                <div className="th-border th-divide mt-5 grid grid-cols-1 divide-y border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="th-inset p-4">
                    <FileCheck2 className="th-accent h-4 w-4" aria-hidden="true" />
                    <p className="th-ink mt-2 font-display text-xs font-bold uppercase">
                      1. NDA &amp; Enclave Intake
                    </p>
                    <p className="th-muted mt-1 text-xs leading-relaxed">
                      Signed IP covenants &amp; role-gated onboarding prior to access.
                    </p>
                  </div>

                  <div className="th-accent-soft p-4">
                    <Network className="th-accent h-4 w-4" aria-hidden="true" />
                    <p className="th-ink mt-2 font-display text-xs font-bold uppercase">
                      2. VPN / VPA Tunneling
                    </p>
                    <p className="th-ink-2 mt-1 text-xs leading-relaxed">
                      Encrypted private access bridging approved workstations &amp; servers.
                    </p>
                  </div>

                  <div className="th-inset p-4">
                    <HardDriveDownload className="th-accent h-4 w-4" aria-hidden="true" />
                    <p className="th-ink mt-2 font-display text-xs font-bold uppercase">
                      3. Audited Delivery &amp; Purge
                    </p>
                    <p className="th-muted mt-1 text-xs leading-relaxed">
                      Encrypted continuity backups deleted permanently upon sign-off.
                    </p>
                  </div>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {activeCategory.controlIndices.map((idx) => {
                    const ctrl = IP_PROTECTION_CONTROLS[idx];
                    return (
                      <EditorialCard key={ctrl.title} className="p-6">
                        <div className="th-accent flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase">
                          <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verified Safeguard</span>
                        </div>
                        <h3 className="th-ink mt-2.5 font-display text-base font-bold uppercase">
                          {ctrl.title}
                        </h3>
                        <p className="th-muted mt-2 text-sm leading-relaxed">
                          {ctrl.detail}
                        </p>
                      </EditorialCard>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
