import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY_INFO } from '@/data/company';
import { ActionButton } from '@/components/ui/ActionButton';
import { useInquiryDrawer } from '@/context/InquiryContext';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const CAPABILITIES = ['Software & Web', 'CRM Solutions', 'Cloud & Networks', 'Digital Growth', 'Tools Setup', 'Cyber Security', '24/7 Support', 'USA Solutions'];
const HERO_SLIDES = [
  { image: '/images/hero-office.jpg', position: '50% 50%', label: 'New Jersey-led delivery', title: 'Technology delivery with clear accountability.', detail: 'A named US engagement lead coordinates delivery, decisions, and support from initial scope through ongoing operation.', service: 'Software & Web Development', stat: 'Serving 10+ countries' },
  { image: '/images/hero-collaboration.jpg', position: '50% 50%', label: 'Product engineering', title: 'Software built around your operating priorities.', detail: 'Product, CRM, cloud, and security specialists work from one agreed roadmap and reporting structure.', service: 'CRM Solutions', stat: 'One coordinated team' },
  { image: '/images/hero-code.jpg', position: '50% 50%', label: 'Security and continuity', title: 'Infrastructure designed for dependable operations.', detail: 'Security controls, managed infrastructure, and responsive support protect the systems your business depends on.', service: 'Cyber Security', stat: '24/7 SLA coverage' },
  { image: '/images/hero-team.jpg', position: '50% 50%', label: 'Cloud and networks', title: 'Infrastructure planned for the next stage of growth.', detail: 'Cloud, network, and workplace systems are designed for resilience, visibility, and responsible scale.', service: 'IT Consulting & Infrastructure', stat: 'Hybrid cloud expertise' },
  { image: '/images/hero-architecture.jpg', position: '50% 50%', label: 'Business platforms', title: 'Tools that make everyday operations easier to run.', detail: 'Integrated platforms bring teams, information, and repeatable work into a clearer operating rhythm.', service: 'Software Tools Setup', stat: 'Practical adoption support' },
  { image: '/images/hero-technology.jpg', position: '50% 50%', label: 'Ongoing support', title: 'A partner that remains involved after launch.', detail: 'Monitoring, support, and improvement planning continue after go-live so critical systems stay dependable.', service: 'Technical Support', stat: 'Support when it matters' },
] as const;

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };
const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = HERO_SLIDES[activeSlide];
  const transition = reducedMotion ? { duration: 0 } : { duration: 0.65, ease };
  const changeSlide = (direction: -1 | 1) => setActiveSlide((current) => (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const interval = window.setInterval(() => setActiveSlide((current) => (current + 1) % HERO_SLIDES.length), 2000);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  return (
    <section data-nav-theme="light" aria-label="Ferrissoft Technologies introduction" className="theme-hero overflow-hidden bg-[#FAFAF9] text-[#1C1917]">
      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} aria-roledescription="carousel" aria-label="Ferrissoft capabilities" className="relative min-h-[40rem] overflow-hidden sm:min-h-[44rem] lg:min-h-[calc(100svh-4.75rem)]">
        <AnimatePresence initial={false}>
          <motion.img key={`${slide.image}-${slide.position}`} src={slide.image} alt={`${slide.label} capability at Ferrissoft`} style={{ objectPosition: slide.position }} initial={reducedMotion ? false : { opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={reducedMotion ? undefined : { opacity: 0, scale: 1.015 }} transition={{ duration: reducedMotion ? 0 : 0.6, ease }} className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
        <div aria-hidden="true" className="hero-overlay-base absolute inset-0 bg-transparent" />
        <div aria-hidden="true" className="hero-overlay-side absolute inset-0 bg-gradient-to-r from-[#FAFAF9]/95 via-[#FAFAF9]/65 to-transparent" />
        <div aria-hidden="true" className="hero-overlay-bottom absolute inset-0 bg-gradient-to-t from-[#FAFAF9]/35 via-transparent to-transparent" />

        <motion.div initial={reducedMotion ? false : 'hidden'} animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }} className="relative mx-auto flex min-h-[40rem] max-w-7xl items-center px-4 py-24 sm:min-h-[44rem] sm:px-6 lg:min-h-[calc(100svh-4.75rem)] lg:py-28">
          <div className="max-w-3xl">
            <motion.p variants={reveal} transition={transition} className="mb-8 flex items-center gap-3 text-sm font-medium text-[#44403C]"><span className="h-px w-10 bg-[#A16207]" aria-hidden="true" />Ferrissoft Technologies Inc. <span className="text-[#A8A29E]">/</span> New Jersey HQ</motion.p>
            <motion.p variants={reveal} transition={transition} className="text-xs font-semibold tracking-[0.13em] text-[#92400E]">{slide.label}</motion.p>
            <motion.h1 variants={reveal} transition={transition} className="mt-4 max-w-3xl font-display text-[clamp(3.35rem,7.2vw,7rem)] font-semibold leading-[0.86] tracking-[-0.07em] text-[#1C1917]">{slide.title}</motion.h1>
            <motion.p variants={reveal} transition={transition} className="mt-8 max-w-xl text-base leading-7 text-[#44403C] sm:text-lg sm:leading-8">{slide.detail}</motion.p>
            <motion.div variants={reveal} transition={transition} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ActionButton onClick={() => openDrawer(slide.service)} variant="dark-solid" className="px-7 py-3 text-sm">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></ActionButton>
              <a href="#services-pillars" className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#1C1917]/25 bg-white/55 px-6 py-3 text-sm font-medium text-[#1C1917] backdrop-blur-sm transition-colors hover:border-[#A16207] hover:text-[#92400E]">Explore services <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </motion.div>
            <motion.a variants={reveal} transition={transition} href={COMPANY_INFO.phoneHref} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#44403C] hover:text-[#1C1917]"><Phone className="h-4 w-4" aria-hidden="true" /> {COMPANY_INFO.phoneDisplay}</motion.a>
          </div>
        </motion.div>

        <div className="absolute left-4 top-6 flex items-center gap-2 sm:left-6 lg:left-[max(2rem,calc((100vw-80rem)/2))]"><span className="border border-[#1C1917]/20 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#1C1917] backdrop-blur-sm">0{activeSlide + 1} / 0{HERO_SLIDES.length}</span><span className="border border-[#1C1917]/15 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#44403C] backdrop-blur-sm">{slide.stat}</span></div>
        <div className="absolute right-4 top-6 flex gap-2 sm:right-6"><button type="button" onClick={() => changeSlide(-1)} aria-label="Previous capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#1C1917]/20 bg-white/75 text-[#1C1917] backdrop-blur-sm transition-colors hover:border-[#A16207] hover:text-[#92400E]"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button><button type="button" onClick={() => changeSlide(1)} aria-label="Next capability slide" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#1C1917]/20 bg-white/75 text-[#1C1917] backdrop-blur-sm transition-colors hover:border-[#A16207] hover:text-[#92400E]"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button></div>
        <div className="absolute inset-x-0 bottom-0 border-t border-[#1C1917]/15 bg-[#FAFAF9]/90 backdrop-blur-sm"><div className="mx-auto grid max-w-7xl grid-cols-3">{HERO_SLIDES.map((item, index) => <button key={item.label} type="button" onClick={() => setActiveSlide(index)} aria-current={index === activeSlide ? 'true' : undefined} className={`min-h-[58px] cursor-pointer border-r border-[#1C1917]/10 px-4 py-2 text-left text-xs font-medium transition-colors last:border-r-0 sm:px-6 ${index === activeSlide ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'}`}><span className="block text-[10px] opacity-70">0{index + 1}</span><span className="mt-1 block truncate">{item.label}</span></button>)}</div></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6"><div className="border-t border-[#1C1917]/15 py-5"><div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"><p className="inline-flex items-center gap-2 text-sm font-medium text-[#44403C]"><ShieldCheck className="h-4 w-4 text-[#A16207]" aria-hidden="true" /> One delivery partner across eight specialist practices.</p><a href="#company-intro" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#92400E] hover:text-[#1C1917]">How we work <ArrowDown className="h-4 w-4" aria-hidden="true" /></a></div><motion.ol initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ visible: { transition: { staggerChildren: 0.045 } } }} className="mt-6 grid grid-cols-2 border-l border-t border-[#1C1917]/15 sm:grid-cols-4 lg:grid-cols-8">{CAPABILITIES.map((capability, index) => <motion.li key={capability} variants={reveal} transition={transition} className="group min-h-24 border-b border-r border-[#1C1917]/15 px-3 py-3 transition-colors hover:bg-[#F1F0ED] sm:px-4"><span className="text-xs tabular-nums text-[#A16207]">{String(index + 1).padStart(2, '0')}</span><span className="mt-4 block text-sm font-medium leading-5 text-[#292524] transition-transform duration-200 group-hover:translate-x-1">{capability}</span></motion.li>)}</motion.ol></div></div>
    </section>
  );
}
