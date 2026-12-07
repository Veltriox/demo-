import { ArrowDown, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const CAPABILITIES = [
  'Software & Web',
  'CRM Solutions',
  'Cloud & Networks',
  'Digital Growth',
  'Tools Setup',
  'Cyber Security',
  '24/7 Support',
  'USA Solutions',
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      data-nav-theme="dark"
      aria-label="Ferrissoft Technologies introduction"
      className="relative overflow-hidden bg-[#08090C] pt-24 text-white sm:pt-28"
    >
      <div aria-hidden="true" className="absolute inset-0 studio-grid opacity-30" />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { x: [0, 28, 0], y: [0, 14, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-12rem] top-[-13rem] h-[34rem] w-[34rem] rounded-full bg-[#315FAE]/25 blur-[110px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid min-h-[calc(100svh-7rem)] items-end gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <motion.div
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="lg:col-span-8 lg:pb-2"
          >
            <motion.p variants={reveal} transition={transition} className="mb-8 flex items-center gap-3 text-sm font-medium text-[#C7D0DD]">
              <span className="h-px w-10 bg-[#D6B272]" aria-hidden="true" />
              Ferrissoft Technologies Inc. <span className="text-[#708099]">/</span> New Jersey HQ
            </motion.p>

            <motion.h1 variants={reveal} transition={transition} className="max-w-4xl font-display text-[clamp(3.15rem,8vw,7.6rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-[#F7F9FC]">
              Engineering that holds when it matters.
            </motion.h1>

            <motion.p variants={reveal} transition={transition} className="mt-8 max-w-2xl text-base leading-7 text-[#C7D0DD] sm:text-lg sm:leading-8">
              We design, build, secure, and operate the systems ambitious teams rely on—from New Jersey, across ten-plus countries.
            </motion.p>

            <motion.div variants={reveal} transition={transition} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionButton
                onClick={() => openDrawer('Software & Web Development')}
                variant="primary"
                className="px-7 py-3 text-sm"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {COMPANY_INFO.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>

          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...transition, delay: reducedMotion ? 0 : 0.35 }}
            className="border-t border-white/15 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1"
            aria-label="Operating facts"
          >
            <dl className="space-y-5">
              <div>
                <dt className="text-xs font-medium text-[#8E9BB0]">Headquarters</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-tight text-white">Lawrence Township, NJ</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#8E9BB0]">Operating model</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-tight text-white">US-led, globally delivered</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#8E9BB0]">Support coverage</dt>
                <dd className="mt-1 font-display text-xl font-semibold tracking-tight text-[#F7E5BB]">24/7 active SLA</dd>
              </div>
            </dl>
            <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-5 text-sm leading-6 text-[#C7D0DD]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B272]" aria-hidden="true" />
              <p>Clear ownership from discovery through secure launch, release management, and long-term support.</p>
            </div>
          </motion.aside>
        </div>

        <div className="border-t border-white/15 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm font-medium text-[#C7D0DD]">One delivery partner across eight specialist practices.</p>
            <a href="#company-intro" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F7E5BB] hover:text-white">
              How we work
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <motion.ol
            initial={reducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{ visible: { transition: { staggerChildren: 0.045 } } }}
            className="mt-6 grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4 lg:grid-cols-8"
          >
            {CAPABILITIES.map((capability, index) => (
              <motion.li
                key={capability}
                variants={reveal}
                transition={transition}
                className="group min-h-24 border-b border-r border-white/15 px-3 py-3 transition-colors hover:bg-white/[0.05] sm:px-4"
              >
                <span className="text-xs tabular-nums text-[#D6B272]">{String(index + 1).padStart(2, '0')}</span>
                <span className="mt-4 block text-sm font-medium leading-5 text-[#E7EBF0] transition-transform duration-200 group-hover:translate-x-1">{capability}</span>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
