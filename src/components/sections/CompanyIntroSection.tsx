import { useEffect, useState } from 'react';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const OPERATING_PRINCIPLES = [
  {
    title: 'Direct accountability',
    detail:
      'A New Jersey engagement lead keeps decisions, SLAs, communication, and IP governance clear from the first brief.',
  },
  {
    title: 'Connected delivery',
    detail:
      'Product, cloud, security, CRM, and growth specialists work to one roadmap and one set of release priorities.',
  },
  {
    title: 'Continuity after launch',
    detail:
      'The people who understand the system remain involved, turning operational insight into measured improvements.',
  },
];

const PHOTO_STORIES = [
  {
    image: '/images/studio-craft.jpg',
    position: '50% 50%',
    alt: 'Ferrissoft enterprise software engineering workstation',
  },
  {
    image: '/images/architectural-detail.jpg',
    position: '50% 50%',
    alt: 'Architectural detail representing secure technology foundations',
  },
  {
    image: '/images/cinematic-horizon.jpg',
    position: '50% 50%',
    alt: 'City network horizon representing managed operations',
  },
  {
    image: '/images/company-operations.jpg',
    position: '50% 50%',
    alt: 'Technology operations meeting',
  },
  {
    image: '/images/company-planning.jpg',
    position: '50% 50%',
    alt: 'Technology planning session',
  },
] as const;

const DELIVERY_ITEMS = [
  'One accountable US engagement lead',
  'A shared roadmap across product, platform, and security',
  'Release support that remains involved after go-live',
];

export function CompanyIntroSection() {
  const reducedMotion = useReducedMotionPref();
  const [activePhoto, setActivePhoto] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return undefined;
    const interval = window.setInterval(
      () => setActivePhoto((current) => (current + 1) % PHOTO_STORIES.length),
      2000
    );
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  return (
    <section
      id="company-intro"
      aria-label="Ferrissoft operating model"
      className="th-band th-border relative overflow-hidden border-t"
    >
      <div aria-hidden="true" className="studio-grid-theme pointer-events-none absolute inset-0 opacity-80" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="th-ink-2 flex items-center gap-3 text-sm font-medium">
            <span className="th-accent-bg h-px w-10" aria-hidden="true" />
            The single-partner model
          </p>
          <h2 className="th-ink mt-6 max-w-xl font-display text-4xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-[3.35rem]">
            One firm. One delivery path.
          </h2>
          <p className="th-muted mt-6 max-w-lg text-base leading-7 sm:text-lg">
            Ferrissoft brings the people responsible for your product, platform, and operations into
            one accountable delivery team.
          </p>
          <ul className="th-border th-ink-2 mt-7 space-y-3 border-l pl-5 text-sm leading-6">
            {DELIVERY_ITEMS.map((item) => (
              <li key={item} className="flex gap-2.5">
                <CircleCheck className="th-accent mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="th-ink mt-8 inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[var(--ink-primary)] pb-1 text-sm font-semibold transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            Meet the firm <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Right 7 Columns: Smooth 2s Rotating Clean 5-Photo Stack (No Captions) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="relative min-h-[24rem] sm:min-h-[30rem] lg:col-span-7"
          aria-label="Ferrissoft delivery photographs"
        >
          {PHOTO_STORIES.map((photo, index) => {
            const position = (index - activePhoto + PHOTO_STORIES.length) % PHOTO_STORIES.length;
            const isVisible = position < 3;
            return (
              <motion.figure
                key={photo.image}
                animate={{
                  opacity: isVisible ? 1 - position * 0.2 : 0,
                  x: position * 20,
                  y: position * 16,
                  rotate: position * 1.4,
                  scale: 1 - position * 0.04,
                  zIndex: 30 - position,
                }}
                transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="th-card th-border absolute inset-0 overflow-hidden border p-2 shadow-xl"
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  style={{ objectPosition: photo.position }}
                  className="h-full w-full object-cover"
                />
              </motion.figure>
            );
          })}
          <div className="sr-only" aria-live="polite">
            Showing photograph {activePhoto + 1} of {PHOTO_STORIES.length}
          </div>
        </div>
      </div>

      {/* Bottom 3 Principles Strip */}
      <div className="th-card th-border relative border-t">
        <div className="th-divide mx-auto grid max-w-7xl divide-y px-4 sm:px-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {OPERATING_PRINCIPLES.map((principle, index) => (
            <article
              key={principle.title}
              className="group py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="th-accent font-mono text-sm tabular-nums">0{index + 1}</span>
              <h3 className="th-ink mt-4 font-display text-2xl font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-1">
                {principle.title}
              </h3>
              <p className="th-muted mt-2.5 max-w-sm text-sm leading-6">{principle.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
