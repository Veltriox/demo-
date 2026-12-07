import { useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const CAPABILITIES = ['Software & Web', 'CRM Solutions', 'Cloud & Networks', 'Digital Growth', 'Tools Setup', 'Cyber Security', '24/7 Support', 'USA Solutions'];

const HERO_SLIDES = [
  {
    image: '/images/cinematic-horizon.jpg',
    label: 'US-led delivery',
    title: 'Build with a team that stays accountable.',
    detail: 'From discovery to launch and support, your delivery lead stays connected to the work.',
    service: 'Software & Web Development',
    stat: '10+ countries served',
  },
  {
    image: '/images/studio-craft.jpg',
    label: 'Product engineering',
    title: 'Turn a business problem into a working system.',
    detail: 'Product strategy, custom software, CRM, and cloud operations move on one shared plan.',
    service: 'CRM Solutions',
    stat: 'One connected delivery path',
  },
  {
    image: '/images/architectural-detail.jpg',
    label: 'Security and continuity',
    title: 'Protect the systems your business depends on.',
    detail: 'Practical security, monitored infrastructure, and responsive support designed to stay operational.',
    service: 'Cyber Security',
    stat: '24/7 active SLA coverage',
  },
] as const;

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.65, ease };
  const goToSlide = (direction: -1 | 1) => setActiveSlide((current) => (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section data-nav-theme="dark" aria-label="Ferrissoft Technologies introduction" className="relative overflow-hidden bg-[#08090C] pt-24 text-white sm:pt-28">
      <div aria-hidden="true" className="absolute inset-0 studio-grid opacity-30" />
      <motion.div aria-hidden="true" animate={reducedMotion ? undefined : { x: [0, 24, 0], y: [0, 16, 0] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} className="absolute right-[-14rem] top-[-14rem] h-[38rem] w-[38rem] rounded-full bg-[#315FAE]/25 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid min-h-[calc(100svh-7rem)] items-center gap-10 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <motion.div initial={reducedMotion ? false : 'hidden'} animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="lg:col-span-5">
            <motion.p variants={reveal} transition={transition} className="mb-8 flex items-center gap-3 text-sm font-medium text-[#C7D0DD]"><span className="h-px w-10 bg-[#D6B272]" aria-hidden="true" />Ferrissoft Technologies Inc. <span className="text-[#708099]">/</span> New Jersey HQ</motion.p>
            <motion.h1 variants={reveal} transition={transition} className="max-w-3xl font-display text-[clamp(3.3rem,6.5vw,6.25rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-[#F7F9FC]">Engineering that holds when it matters.</motion.h1>
            <motion.p variants={reveal} transition={transition} className="mt-8 max-w-xl text-base leading-7 text-[#C7D0DD] sm:text-lg sm:leading-8">We design, build, secure, and operate the systems ambitious teams rely on—from New Jersey, across ten-plus countries.</motion.p>
            <motion.div variants={reveal} transition={transition} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionButton onClick={() => openDrawer()} variant="primary" className="px-7 py-3 text-sm">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></ActionButton>
              <a href={COMPANY_INFO.phoneHref} className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"><Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phoneDisplay}</a>
            </motion.div>
          </motion.div>

          <motion.section initial={reducedMotion ? false : { opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 0.2, duration: reducedMotion ? 0 : 0.85, ease }} aria-roledescription="carousel" aria-label="Ferrissoft capabilities" className="relative overflow-hidden border border-white/15 bg-[#0D121C] p-2 shadow-[18px_18px_0_rgba(214,178,114,0.75)] lg:col-span-7">
            <div className="relative min-h-[30rem] overflow-hidden sm:min-h-[34rem]">
              <AnimatePresence mode="wait">
                <motion.article key={slide.label} initial={reducedMotion ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -24 }} transition={{ duration: reducedMotion ? 0 : 0.38, ease }} className="absolute inset-0">
                  <motion.img src={slide.image} alt="" initial={reducedMotion ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: reducedMotion ? 0 : 0.9, ease }} className="h-full w-full object-cover" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#08090C]/35 to-[#08090C]/10" />
                  <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8">
                    <p className="text-xs font-semibold tracking-[0.13em] text-[#F7E5BB]">{slide.label}</p>
                    <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-5xl">{slide.title}</h2>
                    <p className="mt-4 max-w-lg text-sm leading-6 text-[#DCE5F1] sm:text-base">{slide.detail}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <button type="button" onClick={() => openDrawer(slide.service)} className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-white px-5 py-2.5 text-sm font-semibold text-[#08090C] transition-colors hover:bg-[#E2E8F0]">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                      <a href="#services-pillars" className="inline-flex min-h-[44px] items-center gap-2 border border-white/35 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]">Explore services <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
              <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-8 sm:top-8"><span className="border border-white/30 bg-black/25 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">0{activeSlide + 1} / 0{HERO_SLIDES.length}</span><span className="border border-white/20 bg-black/25 px-3 py-1.5 text-xs font-medium text-[#D6DFED] backdrop-blur-sm">{slide.stat}</span></div>
              <div className="absolute right-5 top-5 flex gap-2 sm:right-8 sm:top-8">
                <button type="button" onClick={() => goToSlide(-1)} aria-label="Previous capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/30 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
                <button type="button" onClick={() => goToSlide(1)} aria-label="Next capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/30 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 border-t border-white/15">
              {HERO_SLIDES.map((item, index) => <button key={item.label} type="button" onClick={() => setActiveSlide(index)} aria-current={index === activeSlide ? 'true' : undefined} className={`min-h-[54px] cursor-pointer border-r border-white/15 px-3 text-left text-xs font-medium transition-colors last:border-r-0 ${index === activeSlide ? 'bg-white text-[#08090C]' : 'text-[#B7C2D3] hover:bg-white/[0.06] hover:text-white'}`}><span className="block text-[10px] opacity-70">0{index + 1}</span><span className="mt-1 block truncate">{item.label}</span></button>)}
            </div>
          </motion.section>
        </div>

        <div className="border-t border-white/15 py-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><p className="inline-flex items-center gap-2 text-sm font-medium text-[#C7D0DD]"><ShieldCheck className="h-4 w-4 text-[#D6B272]" aria-hidden="true" /> One delivery partner across eight specialist practices.</p><a href="#company-intro" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F7E5BB] hover:text-white">How we work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></div>
          <motion.ol initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }} className="mt-6 grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4 lg:grid-cols-8">{CAPABILITIES.map((capability, index) => <motion.li key={capability} variants={reveal} transition={transition} className="group min-h-24 border-b border-r border-white/15 px-3 py-3 transition-colors hover:bg-white/[0.05] sm:px-4"><span className="text-xs tabular-nums text-[#D6B272]">{String(index + 1).padStart(2, '0')}</span><span className="mt-4 block text-sm font-medium leading-5 text-[#E7EBF0] transition-transform duration-200 group-hover:translate-x-1">{capability}</span></motion.li>)}</motion.ol>
        </div>
      </div>
    </section>
  );
}
