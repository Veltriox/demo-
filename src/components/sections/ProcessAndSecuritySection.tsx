import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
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
  const processTrackRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState<number>(0);
  const lastPhaseRef = useRef<number>(0);
  const [activeSecurityCat, setActiveSecurityCat] = useState<string>('nda');
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: processTrackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (reducedMotion || window.innerWidth < 1024) return;
    const band = Math.min(
      SDLC_PHASES.length - 1,
      Math.max(0, Math.floor(latest * SDLC_PHASES.length))
    );
    if (band !== lastPhaseRef.current) {
      lastPhaseRef.current = band;
      setActivePhase(band);
    }
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], [-24, 36]);

  const currentGate = SDLC_PHASES[activePhase] ?? SDLC_PHASES[0];
  const activeCategory =
    SECURITY_CATEGORIES.find((c) => c.id === activeSecurityCat) ?? SECURITY_CATEGORIES[0];

  return (
    <>
      {/* Section 05: Engineering Methodology — Same Unified #08090C Theme + Moving Backdrop */}
      <section
        data-nav-theme="dark"
        aria-label="Engineering methodology"
        className="relative border-t border-white/15 bg-[#08090C] text-white"
      >
        <div ref={processTrackRef} className="relative lg:min-h-[250vh]">
          <div className="relative overflow-hidden lg:sticky lg:top-16">
            <motion.div
              aria-hidden="true"
              style={reducedMotion ? undefined : { scale: bgScale, y: bgY }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src="/images/studio-craft.jpg"
                alt=""
                className="h-full w-full object-cover object-center opacity-15"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08090C] via-[#08090C]/85 to-[#08090C]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-grid opacity-55" />

            <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-12">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <SectionHeader
                  tone="dark"
                  eyebrow="CHAPTER // 05 · DELIVERY METHODOLOGY"
                  title="Five Engineering Gates."
                  emphasis="Verified at Every Turn."
                  description="Scroll smoothly through all five SDLC gates—or select any gate directly—to inspect sprint artifacts and checkpoints."
                />

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-slate-400">
                    GATE {currentGate.step} / 05
                  </span>
                  <ActionButton to="/process" variant="secondary" className="px-5 py-2 text-xs uppercase tracking-wider">
                    Full Specs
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

              <div
                className="mt-7 grid grid-cols-1 divide-y divide-white/12 border border-white/15 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
                role="tablist"
                aria-label="Engineering delivery gates"
              >
                {SDLC_PHASES.map((phase, idx) => {
                  const selected = idx === activePhase;
                  const completed = idx <= activePhase;
                  return (
                    <button
                      key={phase.step}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePhase(idx)}
                      className={`cursor-pointer p-4 text-left transition-colors ${
                        selected
                          ? 'bg-[#111622] text-white'
                          : completed
                            ? 'bg-[#0C0E14] text-slate-200'
                            : 'bg-[#08090C]/90 text-slate-400 hover:bg-[#0D111A] hover:text-white'
                      }`}
                    >
                      <p
                        className={`font-mono text-xs font-bold tabular-nums ${
                          selected ? 'text-blue-400' : 'text-slate-500'
                        }`}
                      >
                        GATE // {phase.step}
                      </p>
                      <p className="mt-1.5 font-display text-sm font-bold uppercase text-white">
                        {phase.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentGate.step}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="surface-carbon p-6 sm:p-9"
                  >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                      <div className="space-y-4 lg:col-span-7">
                        <p className="font-mono text-xs font-semibold tracking-wider text-blue-400 uppercase">
                          ACTIVE PHASE // {currentGate.step} OF 05
                        </p>
                        <h3 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
                          {currentGate.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                          {currentGate.summary}
                        </p>
                      </div>

                      <div className="space-y-2.5 lg:col-span-5">
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-blue-400 uppercase">
                          VERIFIED GATE OUTPUTS
                        </p>
                        <div className="space-y-2">
                          {currentGate.artifacts.map((art) => (
                            <div
                              key={art}
                              className="flex items-center gap-3 border border-white/12 bg-[#08090C] px-4 py-3 text-xs font-semibold tracking-wide text-white uppercase"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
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
          </div>
        </div>
      </section>

      {/* Section 06: Security & Data Privacy — Unified Dark Architectural Theme */}
      <section
        data-nav-theme="dark"
        aria-label="Security and data privacy"
        className="border-t border-white/15 bg-[#08090C] py-24 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeader
                tone="dark"
                eyebrow="CHAPTER // 06 · SECURITY & IP PRIVACY"
                title="Confidentiality Built Into"
                emphasis="Every Architecture."
                description="Clean operational boundaries protect your source code, credentials, and business data across every engagement."
              />

              <div
                className="divide-y divide-white/12 border border-white/12"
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
                          ? 'border-l-2 border-l-blue-400 bg-[#111622]'
                          : 'bg-[#0C0E14] hover:bg-[#10141F]'
                      }`}
                    >
                      <p className="font-mono text-xs font-semibold tracking-wider text-blue-400 uppercase">
                        {cat.label}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold uppercase text-white">
                        {cat.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="surface-carbon p-6">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-400 uppercase">
                  DATA &amp; IP ISOLATION PIPELINE
                </p>

                <div className="mt-5 grid grid-cols-1 divide-y divide-white/12 border border-white/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="bg-[#08090C] p-4">
                    <FileCheck2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-bold uppercase text-white">
                      1. NDA &amp; Enclave Intake
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      Signed IP covenants &amp; role-gated onboarding prior to access.
                    </p>
                  </div>

                  <div className="bg-[#111622] p-4">
                    <Network className="h-4 w-4 text-blue-300" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-bold uppercase text-white">
                      2. VPN / VPA Tunneling
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Encrypted private access bridging approved workstations &amp; servers.
                    </p>
                  </div>

                  <div className="bg-[#08090C] p-4">
                    <HardDriveDownload className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <p className="mt-2 font-display text-xs font-bold uppercase text-white">
                      3. Audited Delivery &amp; Purge
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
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
                        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-400 uppercase">
                          <FolderLock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verified Safeguard</span>
                        </div>
                        <h3 className="mt-2.5 font-display text-base font-bold uppercase text-white">
                          {ctrl.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400">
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
