import { ArrowDown, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const CAPABILITIES = [
  'Software & Web', 'CRM Solutions', 'Cloud & Networks', 'Digital Growth',
  'Tools Setup', 'Cyber Security', '24/7 Support', 'USA Solutions',
];

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.65, ease };

  return (
    <section data-nav-theme="dark" aria-label="Ferrissoft Technologies introduction" className="relative overflow-hidden bg-[#08090C] pt-24 text-white sm:pt-28">
      <div aria-hidden="true" className="absolute inset-0 studio-grid opacity-30" />
      <motion.div
        aria-hidden="true"
        animate={reducedMotion ? undefined : { x: [0, 24, 0], y: [0, 16, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-14rem] top-[-14rem] h-[38rem] w-[38rem] rounded-full bg-[#315FAE]/25 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid min-h-[calc(100svh-7rem)] items-center gap-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <motion.div
            initial={reducedMotion ? false : 'hidden'}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="lg:col-span-6"
          >
            <motion.p variants={reveal} transition={transition} className="mb-8 flex items-center gap-3 text-sm font-medium text-[#C7D0DD]">
              <span className="h-px w-10 bg-[#D6B272]" aria-hidden="true" />
              Ferrissoft Technologies Inc. <span className="text-[#708099]">/</span> New Jersey HQ
            </motion.p>
            <motion.h1 variants={reveal} transition={transition} className="max-w-3xl font-display text-[clamp(3.4rem,7vw,6.6rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-[#F7F9FC]">
              Engineering that holds when it matters.
            </motion.h1>
            <motion.p variants={reveal} transition={transition} className="mt-8 max-w-xl text-base leading-7 text-[#C7D0DD] sm:text-lg sm:leading-8">
              We design, build, secure, and operate the systems ambitious teams rely on—from New Jersey, across ten-plus countries.
            </motion.p>
            <motion.div variants={reveal} transition={transition} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionButton onClick={() => openDrawer('Software & Web Development')} variant="primary" className="px-7 py-3 text-sm">
                Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <a href={COMPANY_INFO.phoneHref} className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]">
                <Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phoneDisplay}
              </a>
            </motion.div>
          </motion.div>

          <motion.figure
            initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={reducedMotion ? undefined : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ delay: reducedMotion ? 0 : 0.18, duration: reducedMotion ? 0 : 1.05, ease }}
            className="relative overflow-hidden border border-white/15 bg-[#0D121C] p-2 shadow-[18px_18px_0_rgba(214,178,114,0.75)] lg:col-span-6"
          >
            <motion.img
              src="/images/cinematic-horizon.jpg"
              alt="Illuminated city and network horizon representing Ferrissoft global delivery"
              initial={reducedMotion ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : 1.4, ease }}
              className="aspect-[4/3] w-full object-cover object-center"
            />
            <div aria-hidden="true" className="absolute inset-2 bg-gradient-to-t from-[#08090C]/90 via-transparent to-transparent" />
            <div className="absolute inset-x-6 bottom-6 grid gap-4 sm:grid-cols-3">
              <div className="border-l border-[#D6B272] pl-3">
                <p className="text-[11px] text-[#B7C2D3]">Headquarters</p>
                <p className="mt-1 text-sm font-semibold text-white">Lawrence Township, NJ</p>
              </div>
              <div className="border-l border-white/30 pl-3">
                <p className="text-[11px] text-[#B7C2D3]">Operating model</p>
                <p className="mt-1 text-sm font-semibold text-white">US-led, global delivery</p>
              </div>
              <div className="border-l border-white/30 pl-3">
                <p className="text-[11px] text-[#B7C2D3]">Support coverage</p>
                <p className="mt-1 text-sm font-semibold text-[#F7E5BB]">24/7 active SLA</p>
              </div>
            </div>
            <figcaption className="sr-only">Ferrissoft provides US-governed technology delivery worldwide.</figcaption>
          </motion.figure>
        </div>

        <div className="border-t border-white/15 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#C7D0DD]"><ShieldCheck className="h-4 w-4 text-[#D6B272]" aria-hidden="true" /> One delivery partner across eight specialist practices.</p>
            <a href="#company-intro" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F7E5BB] hover:text-white">How we work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
          </div>
          <motion.ol initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }} className="mt-6 grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4 lg:grid-cols-8">
            {CAPABILITIES.map((capability, index) => (
              <motion.li key={capability} variants={reveal} transition={transition} className="group min-h-24 border-b border-r border-white/15 px-3 py-3 transition-colors hover:bg-white/[0.05] sm:px-4">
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
