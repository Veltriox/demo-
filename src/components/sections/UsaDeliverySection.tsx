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
      data-nav-theme="light"
      aria-label="USA client solutions and engagement models"
      className="bg-white py-24 text-[#08090C] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Lawrence Township, NJ Headquarters */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader
              tone="ivory"
              eyebrow="CHAPTER // 07 · USA CLIENT SOLUTIONS"
              title="New Jersey Headquarters."
              emphasis="Global Engineering Reach."
              description="Direct US account governance from Lawrence Township, NJ paired with flexible commercial and delivery structures."
            />

            <div className="border border-[#DCE1E9] bg-[#F8FAFC] p-7">
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#2563EB] uppercase">
                      {COMPANY_INFO.headquarters.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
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
                      className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#2563EB] uppercase hover:text-[#08090C]"
                    >
                      View on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#DCE1E9] pt-4 text-sm">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-[#08090C] hover:text-[#2563EB]"
                  >
                    <Phone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="flex items-center gap-2.5 font-semibold text-[#08090C] hover:text-[#2563EB]"
                  >
                    <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <p className="flex items-center gap-2.5 pt-1 text-xs text-[#475569]">
                    <Globe2 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>International operations spanning 10+ countries</span>
                  </p>
                </div>
              </div>
            </div>

            <ActionButton to="/services/usa-client-solutions" variant="light-outline">
              Explore USA Client Solutions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionButton>
          </div>

          {/* Right: Sharp Commercial Model Selector */}
          <div className="lg:col-span-7">
            <div className="border border-[#DCE1E9] bg-white p-6 sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
                  COMMERCIAL EXECUTION MODELS
                </p>
                <span className="font-mono text-[11px] text-[#64748B]">SELECT WORKING STRUCTURE</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#08090C]">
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
                          ? 'border-[#08090C] bg-[#08090C] text-white'
                          : 'border-[#DCE1E9] bg-[#F8FAFC] text-[#475569] hover:border-[#08090C] hover:text-[#08090C]'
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
                  className="mt-6 border border-[#DCE1E9] bg-[#F8FAFC] p-6"
                >
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    Ideal For: {currentModel.bestFor}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {currentModel.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#DCE1E9] pt-4">
                    {currentModel.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#08090C]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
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
