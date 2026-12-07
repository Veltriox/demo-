import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { CLIENT_SECTORS, VERIFIED_TESTIMONIALS } from '@/data/company';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const total = VERIFIED_TESTIMONIALS.length;
  const active = VERIFIED_TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      aria-label="Client voices and sectors"
      className="th-page th-border overflow-x-clip border-t py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-7 lg:col-span-5">
            <SectionHeader
              eyebrow="CHAPTER // 08 · CLIENT VOICES"
              title="Proven Across"
              emphasis="Real Production."
              description="Authentic feedback from multi-year web engineering, mobile application delivery, SLA maintenance, and digital growth engagements."
            />

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {CLIENT_SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="th-card th-border th-ink-2 border px-3 py-1.5"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="th-card th-border border p-7 sm:p-10">
              <div className="th-border flex items-center justify-between gap-4 border-b pb-5">
                <div className="th-accent inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                  <span>CLIENT REPORT // 0{index + 1} OF 0{total}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="th-inset th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="th-inset th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors hover:border-[var(--accent-primary)]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-7 min-h-[172px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={active.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-6"
                  >
                    <p className="th-ink font-display text-xl leading-relaxed font-medium sm:text-2xl">
                      “{active.quote}”
                    </p>
                    <footer className="th-border flex flex-wrap items-center justify-between gap-4 border-t pt-5">
                      <div>
                        <p className="th-ink font-display text-base font-bold uppercase">
                          {active.author}
                        </p>
                        <p className="th-muted font-mono text-xs">{active.role}</p>
                      </div>
                      <span className="th-accent-soft th-accent border px-3.5 py-1 font-mono text-xs font-semibold uppercase">
                        {active.domain}
                      </span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center gap-1.5" role="tablist" aria-label="Select testimonial">
                {VERIFIED_TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`View testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 cursor-pointer transition-all ${
                      i === index ? 'th-accent-bg w-10' : 'w-3 bg-[var(--border-strong)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
