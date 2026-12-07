import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { CLIENT_SECTORS, VERIFIED_TESTIMONIALS } from '@/data/company';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const total = VERIFIED_TESTIMONIALS.length;
  const active = VERIFIED_TESTIMONIALS[index];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const tickerX = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      aria-label="Client voices and sectors"
      className="overflow-x-clip border-t border-white/15 bg-[#08090C] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mb-14 border-y border-white/15 bg-[#0C0E14] py-3">
        <motion.div
          style={reducedMotion ? undefined : { x: tickerX }}
          className="flex w-max items-center gap-10 px-6 font-mono text-xs tracking-[0.18em] text-slate-400 whitespace-nowrap uppercase"
        >
          {CLIENT_SECTORS.map((sector) => (
            <span key={sector} className="inline-flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-blue-500" aria-hidden="true" />
              <span>{sector}</span>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-7 lg:col-span-5">
            <SectionHeader
              tone="dark"
              eyebrow="CHAPTER // 08 · CLIENT VOICES"
              title="Proven Across"
              emphasis="Real Production."
              description="Authentic feedback from multi-year web engineering, mobile application delivery, SLA maintenance, and digital growth engagements."
            />

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {CLIENT_SECTORS.map((sector) => (
                <span
                  key={sector}
                  className="border border-white/15 bg-[#0C0E14] px-3 py-1.5 text-slate-300"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-carbon p-7 sm:p-10">
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-5">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-400 uppercase">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                  <span>CLIENT REPORT // 0{index + 1} OF 0{total}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#08090C] text-white transition-colors hover:border-blue-400"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 bg-[#08090C] text-white transition-colors hover:border-blue-400"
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
                    <p className="font-display text-xl leading-relaxed font-medium text-white sm:text-2xl">
                      “{active.quote}”
                    </p>
                    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
                      <div>
                        <p className="font-display text-base font-bold text-white uppercase">
                          {active.author}
                        </p>
                        <p className="font-mono text-xs text-slate-400">{active.role}</p>
                      </div>
                      <span className="border border-blue-400/35 bg-blue-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-blue-300 uppercase">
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
                      i === index ? 'w-10 bg-blue-400' : 'w-3 bg-white/20 hover:bg-white/40'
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
