import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { ENGAGEMENT_MODELS } from '@/data/process';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { ActionButton } from '@/components/ui/ActionButton';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function UsaDeliverySection() {
  const [selectedModelId, setSelectedModelId] = useState(ENGAGEMENT_MODELS[0].id);
  const reducedMotion = useReducedMotionPref();
  const currentModel =
    ENGAGEMENT_MODELS.find((m) => m.id === selectedModelId) ?? ENGAGEMENT_MODELS[0];

  return (
    <section
      aria-label="USA client solutions and engagement models"
      className="th-band th-border border-t py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Lawrence Township, NJ Headquarters */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              eyebrow="CHAPTER // 07 · USA CLIENT SOLUTIONS"
              title="New Jersey Headquarters."
              emphasis="Global Engineering Reach."
              description="Direct US account governance from Lawrence Township, NJ paired with flexible commercial and delivery structures."
            />

            <div className="th-card th-border border p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="th-accent mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="th-accent font-mono text-xs font-bold tracking-[0.14em] uppercase">
                      {COMPANY_INFO.headquarters.label}
                    </p>
                    <p className="th-ink-2 mt-1.5 text-sm leading-relaxed">
                      {COMPANY_INFO.headquarters.street}
                      <br />
                      {COMPANY_INFO.headquarters.cityStateZip}
                      <br />
                      {COMPANY_INFO.headquarters.country}
                    </p>
                    <a
                      href={COMPANY_INFO.headquarters.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="th-accent mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase hover:underline"
                    >
                      View on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="th-border space-y-2.5 border-t pt-4 text-sm">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="th-ink flex items-center gap-2.5 font-semibold hover:text-[var(--accent-primary)]"
                  >
                    <Phone className="th-accent h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="th-ink flex items-center gap-2.5 font-semibold hover:text-[var(--accent-primary)]"
                  >
                    <Mail className="th-accent h-4 w-4" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <p className="th-muted flex items-center gap-2.5 pt-1 text-xs">
                    <Globe2 className="th-accent h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>International operations spanning 10+ countries</span>
                  </p>
                </div>
              </div>
            </div>

            <ActionButton to="/services/usa-client-solutions" variant="secondary">
              Explore USA Client Solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionButton>
          </div>

          {/* Right: Commercial Model Selector */}
          <div className="lg:col-span-7">
            <div className="th-card th-border border p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="th-accent font-mono text-xs font-semibold tracking-[0.14em] uppercase">
                  COMMERCIAL EXECUTION MODELS
                </p>
                <span className="th-muted font-mono text-[11px]">SELECT WORKING STRUCTURE</span>
              </div>
              <h3 className="th-ink mt-2 font-display text-2xl font-bold uppercase">
                Engagement &amp; Commercial Models
              </h3>

              <div
                className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2"
                role="tablist"
                aria-label="Engagement models"
              >
                {ENGAGEMENT_MODELS.map((model, idx) => {
                  const active = model.id === currentModel.id;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedModelId(model.id)}
                      className={`min-h-[48px] cursor-pointer border px-4 py-2.5 text-left text-xs font-bold tracking-wide uppercase transition-colors ${
                        active
                          ? 'border-[var(--accent-bright)] bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                          : 'th-inset th-border th-muted hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span className="mr-2 font-mono opacity-60">0{idx + 1}</span>
                      <span>{model.name}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentModel.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="th-inset th-border mt-6 border p-6"
                >
                  <p className="th-accent font-mono text-xs font-semibold tracking-wider uppercase">
                    Ideal For: {currentModel.bestFor}
                  </p>
                  <p className="th-ink-2 mt-2.5 text-sm leading-relaxed sm:text-base">
                    {currentModel.description}
                  </p>
                  <ul className="th-border mt-5 space-y-2.5 border-t pt-4">
                    {currentModel.highlights.map((item) => (
                      <li key={item} className="th-ink flex items-start gap-2.5 text-sm">
                        <Check className="th-accent mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
