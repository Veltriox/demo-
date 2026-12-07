import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function ConsultationCta() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [-45, 45]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const tickerX = useTransform(scrollYProgress, [0, 1], ['-5%', '10%']);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      aria-label="Start your consultation"
      className="relative overflow-hidden border-t border-white/15 bg-[#08090C] py-28 text-white sm:py-36"
    >
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/architectural-detail.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090C]/95 via-[#08090C]/85 to-[#08090C]/75"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-400 uppercase">
              FINALE // START YOUR INITIATIVE
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] text-white uppercase sm:text-5xl lg:text-[3.6rem]">
              Let&apos;s Build Something That{' '}
              <span className="block text-blue-400">Moves Business Forward.</span>
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Connect with Ferrissoft Technologies Inc. to scope your custom software build,
              enterprise platform deployment, cloud migration, or ongoing 24/7 operations.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <ActionButton
                onClick={() => openDrawer()}
                variant="primary"
                className="px-7 py-3.5 text-xs uppercase tracking-wider"
              >
                Book Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <ActionButton
                to="/contact"
                variant="secondary"
                className="px-7 py-3.5 text-xs uppercase tracking-wider"
              >
                Contact Team
              </ActionButton>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-300">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-blue-300"
              >
                <Phone className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="text-slate-600">//</span>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-1.5 font-medium text-white hover:text-blue-300"
              >
                <Mail className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-20 border-t border-white/15 pt-4">
        <motion.div
          style={reducedMotion ? undefined : { x: tickerX }}
          className="flex w-max items-center gap-10 px-6 font-mono text-xs tracking-[0.18em] text-slate-400 whitespace-nowrap uppercase"
        >
          {[
            'FERRISSOFT TECHNOLOGIES INC.',
            'LAWRENCE TOWNSHIP, NJ 08648',
            'SERVING 10+ COUNTRIES',
            '(609) 712-2785',
            'SUPPORT@FERRISSOFT.COM',
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-3">
              <span className="h-1.5 w-1.5 bg-red-600" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
