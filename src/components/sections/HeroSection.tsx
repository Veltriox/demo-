import { useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const CAPABILITIES = ['Software & Web', 'CRM Solutions', 'Cloud & Networks', 'Digital Growth', 'Tools Setup', 'Cyber Security', '24/7 Support', 'USA Solutions'];
const HERO_SLIDES = [
  { image: '/images/cinematic-horizon.jpg', label: 'US-led delivery', title: 'Engineering that holds when it matters.', detail: 'From discovery to launch and support, your delivery lead stays connected to the work.', service: 'Software & Web Development', stat: '10+ countries served' },
  { image: '/images/studio-craft.jpg', label: 'Product engineering', title: 'Turn a business problem into a working system.', detail: 'Product strategy, custom software, CRM, and cloud operations move on one shared plan.', service: 'CRM Solutions', stat: 'One connected delivery path' },
  { image: '/images/architectural-detail.jpg', label: 'Security and continuity', title: 'Protect the systems your business depends on.', detail: 'Practical security, monitored infrastructure, and responsive support designed to stay operational.', service: 'Cyber Security', stat: '24/7 active SLA coverage' },
] as const;

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = HERO_SLIDES[activeSlide];
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.65, ease };
  const changeSlide = (direction: -1 | 1) => setActiveSlide((current) => (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section data-nav-theme="dark" aria-label="Ferrissoft Technologies introduction" className="overflow-hidden bg-[#08090C] text-white">
      <div aria-roledescription="carousel" aria-label="Ferrissoft capabilities" className="relative min-h-[40rem] overflow-hidden sm:min-h-[44rem] lg:min-h-[calc(100svh-4.75rem)]">
        <img key={slide.image} src={slide.image} alt={`${slide.label} capability at Ferrissoft`} className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[#06080D]/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#06080D]/95 via-[#06080D]/76 to-[#06080D]/15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#06080D]/85 via-transparent to-[#06080D]/15" />

        <motion.div initial={reducedMotion ? false : 'hidden'} animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="relative mx-auto flex min-h-[40rem] max-w-7xl items-center px-4 py-24 sm:min-h-[44rem] sm:px-6 lg:min-h-[calc(100svh-4.75rem)] lg:py-28">
          <div className="max-w-3xl">
            <motion.p variants={reveal} transition={transition} className="mb-8 flex items-center gap-3 text-sm font-medium text-[#DCE5F1]"><span className="h-px w-10 bg-[#D6B272]" aria-hidden="true" />Ferrissoft Technologies Inc. <span className="text-[#9AA7B8]">/</span> New Jersey HQ</motion.p>
            <motion.p variants={reveal} transition={transition} className="text-xs font-semibold tracking-[0.13em] text-[#F7E5BB]">{slide.label}</motion.p>
            <motion.h1 variants={reveal} transition={transition} className="mt-4 max-w-3xl font-display text-[clamp(3.35rem,7.2vw,7rem)] font-semibold leading-[0.86] tracking-[-0.07em] text-white">{slide.title}</motion.h1>
            <motion.p variants={reveal} transition={transition} className="mt-8 max-w-xl text-base leading-7 text-[#E1E8F1] sm:text-lg sm:leading-8">{slide.detail} Ferrissoft builds, secures, and operates the systems ambitious teams rely on.</motion.p>
            <motion.div variants={reveal} transition={transition} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionButton onClick={() => openDrawer(slide.service)} variant="primary" className="px-7 py-3 text-sm">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></ActionButton>
              <a href="#services-pillars" className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-white/40 bg-black/15 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]">Explore services <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </motion.div>
            <motion.a variants={reveal} transition={transition} href={COMPANY_INFO.phoneHref} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#DCE5F1] hover:text-white"><Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phoneDisplay}</motion.a>
          </div>
        </motion.div>

        <div className="absolute left-4 top-6 flex items-center gap-2 sm:left-6 lg:left-[max(2rem,calc((100vw-80rem)/2))]"><span className="border border-white/30 bg-black/35 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">0{activeSlide + 1} / 0{HERO_SLIDES.length}</span><span className="border border-white/20 bg-black/35 px-3 py-1.5 text-xs font-medium text-[#D6DFED] backdrop-blur-sm">{slide.stat}</span></div>
        <div className="absolute right-4 top-6 flex gap-2 sm:right-6"><button type="button" onClick={() => changeSlide(-1)} aria-label="Previous capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/35 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button><button type="button" onClick={() => changeSlide(1)} aria-label="Next capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/35 bg-black/25 text-white backdrop-blur-sm transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button></div>
        <div className="absolute inset-x-0 bottom-0 border-t border-white/20 bg-[#06080D]/80 backdrop-blur-sm"><div className="mx-auto grid max-w-7xl grid-cols-3">{HERO_SLIDES.map((item, index) => <button key={item.label} type="button" onClick={() => setActiveSlide(index)} aria-current={index === activeSlide ? 'true' : undefined} className={`min-h-[58px] cursor-pointer border-r border-white/15 px-4 py-2 text-left text-xs font-medium transition-colors last:border-r-0 sm:px-6 ${index === activeSlide ? 'bg-white text-[#08090C]' : 'text-[#C7D0DD] hover:bg-white/[0.08] hover:text-white'}`}><span className="block text-[10px] opacity-70">0{index + 1}</span><span className="mt-1 block truncate">{item.label}</span></button>)}</div></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6"><div className="border-t border-white/15 py-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><p className="inline-flex items-center gap-2 text-sm font-medium text-[#C7D0DD]"><ShieldCheck className="h-4 w-4 text-[#D6B272]" aria-hidden="true" /> One delivery partner across eight specialist practices.</p><a href="#company-intro" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#F7E5BB] hover:text-white">How we work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></div><motion.ol initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }} className="mt-6 grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4 lg:grid-cols-8">{CAPABILITIES.map((capability, index) => <motion.li key={capability} variants={reveal} transition={transition} className="group min-h-24 border-b border-r border-white/15 px-3 py-3 transition-colors hover:bg-white/[0.05] sm:px-4"><span className="text-xs tabular-nums text-[#D6B272]">{String(index + 1).padStart(2, '0')}</span><span className="mt-4 block text-sm font-medium leading-5 text-[#E7EBF0] transition-transform duration-200 group-hover:translate-x-1">{capability}</span></motion.li>)}</motion.ol></div></div>
    </section>
  );
}
