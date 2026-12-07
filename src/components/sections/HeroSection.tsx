import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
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

const HERO_SLIDES = [
  {
    image: '/images/hero-office.jpg',
    position: '50% 50%',
    label: 'New Jersey-led delivery',
    title: 'Technology delivery with clear accountability.',
    detail:
      'A named US engagement lead coordinates delivery, decisions, and support from initial scope through ongoing operation.',
    service: 'Software & Web Development',
    stat: 'Serving 10+ countries',
  },
  {
    image: '/images/hero-collaboration.jpg',
    position: '50% 50%',
    label: 'Product engineering',
    title: 'Software built around your operating priorities.',
    detail:
      'Product, CRM, cloud, and security specialists work from one agreed roadmap and reporting structure.',
    service: 'CRM Solutions',
    stat: 'One coordinated team',
  },
  {
    image: '/images/hero-code.jpg',
    position: '50% 50%',
    label: 'Security and continuity',
    title: 'Infrastructure designed for dependable operations.',
    detail:
      'Security controls, managed infrastructure, and responsive support protect the systems your business depends on.',
    service: 'Cyber Security',
    stat: '24/7 SLA coverage',
  },
  {
    image: '/images/hero-team.jpg',
    position: '50% 50%',
    label: 'Cloud and networks',
    title: 'Infrastructure planned for the next stage of growth.',
    detail:
      'Cloud, network, and workplace systems are designed for resilience, visibility, and responsible scale.',
    service: 'IT Consulting & Infrastructure',
    stat: 'Hybrid cloud expertise',
  },
  {
    image: '/images/hero-architecture.jpg',
    position: '50% 50%',
    label: 'Business platforms',
    title: 'Tools that make everyday operations easier to run.',
    detail:
      'Integrated platforms bring teams, information, and repeatable work into a clearer operating rhythm.',
    service: 'Software Tools Setup',
    stat: 'Practical adoption support',
  },
  {
    image: '/images/hero-technology.jpg',
    position: '50% 50%',
    label: 'Ongoing support',
    title: 'A partner that remains involved after launch.',
    detail:
      'Monitoring, support, and improvement planning continue after go-live so critical systems stay dependable.',
    service: 'Technical Support',
    stat: 'Support when it matters',
  },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { openDrawer } = useInquiryDrawer();
  const reducedMotion = useReducedMotionPref();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const slide = HERO_SLIDES[activeSlide];
  const changeSlide = (direction: -1 | 1) =>
    setActiveSlide((current) => (current + direction + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const interval = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % HERO_SLIDES.length),
      2000
    );
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  return (
    <section
      aria-label="Ferrissoft Technologies introduction"
      className="th-page overflow-hidden pt-[76px]"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Ferrissoft capabilities"
        className="relative flex min-h-[calc(100svh-4.75rem)] flex-col justify-between overflow-hidden"
      >
        {/* Smooth 0.65s Cross-Fading Full-Bleed Photography */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={slide.image}
            src={slide.image}
            alt={`${slide.label} capability at Ferrissoft`}
            style={{ objectPosition: slide.position }}
            initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Directional Gradient Scrims Keeping Left Typography Readable & Right Imagery Vivid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: 'var(--hero-scrim-side)' }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: 'var(--hero-scrim-bottom)' }}
        />

        {/* Top Counter & Navigation Row */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-5 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="th-card th-border th-ink border px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
              0{activeSlide + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="th-card th-border th-muted border px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
              {slide.stat}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              aria-label="Previous capability slide"
              className="th-card th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border backdrop-blur-sm transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              aria-label="Next capability slide"
              className="th-card th-border th-ink inline-flex h-10 w-10 cursor-pointer items-center justify-center border backdrop-blur-sm transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Center Editorial Content (Fits Cleanly Inside First Viewport Above Tabs) */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-8 sm:px-6 sm:py-10">
          <div className="max-w-2xl">
            <p className="th-ink-2 mb-4 flex items-center gap-3 text-xs font-medium sm:text-sm">
              <span className="th-accent-bg h-px w-8" aria-hidden="true" />
              <span>{COMPANY_INFO.legalName}</span>
              <span className="th-muted">/</span>
              <span>New Jersey HQ</span>
            </p>

            <p className="th-accent text-xs font-semibold tracking-[0.14em] uppercase">
              {slide.label}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.3, ease }}
              >
                <h1 className="th-ink mt-2.5 max-w-2xl font-display text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[3.55rem] xl:text-[4rem]">
                  {slide.title}
                </h1>
                <p className="th-ink-2 mt-4 max-w-xl text-sm leading-6 sm:text-base sm:leading-7">
                  {slide.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ActionButton
                onClick={() => openDrawer(slide.service)}
                variant="primary"
                className="px-6 py-3 text-sm"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <a
                href="#services-pillars"
                className="th-card th-border th-ink inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                Explore services
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="th-ink-2 inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-medium transition-colors hover:text-[var(--accent-primary)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 6-Tab Discipline Selector Strip */}
        <div className="th-band th-border relative z-10 border-t backdrop-blur-md">
          <div className="th-divide mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
            {HERO_SLIDES.map((item, index) => {
              const isSelected = index === activeSlide;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`min-h-[54px] cursor-pointer px-4 py-2 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[var(--surface-active)] text-[var(--ink-on-active)]'
                      : 'th-muted hover:bg-[var(--surface-card)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="block font-mono text-[10px] opacity-75">0{index + 1}</span>
                  <span className="mt-0.5 block truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 8-Column Specialist Practices Quick Index Strip */}
      <div className="th-page mx-auto max-w-7xl px-4 sm:px-6">
        <div className="th-border border-t py-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <p className="th-ink-2 inline-flex items-center gap-2 text-sm font-medium">
              <ShieldCheck className="th-accent h-4 w-4" aria-hidden="true" />
              One delivery partner across eight specialist practices.
            </p>
            <a
              href="#company-intro"
              className="th-accent inline-flex w-fit items-center gap-2 text-sm font-medium hover:underline"
            >
              How we work <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <ol className="th-border mt-5 grid grid-cols-2 border-l border-t sm:grid-cols-4 lg:grid-cols-8">
            {CAPABILITIES.map((capability, index) => (
              <li
                key={capability}
                className="th-border group min-h-22 border-b border-r px-3 py-3 transition-colors hover:bg-[var(--surface-band)] sm:px-4"
              >
                <span className="th-accent font-mono text-xs tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="th-ink mt-3 block text-sm font-medium leading-5 transition-transform duration-200 group-hover:translate-x-1">
                  {capability}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
