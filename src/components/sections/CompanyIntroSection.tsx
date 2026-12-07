import { ArrowRight, CircleCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const OPERATING_PRINCIPLES = [
  {
    title: 'US accountability',
    detail: 'A New Jersey point of ownership keeps decisions, SLAs, communication, and IP governance clear from the first brief.',
  },
  {
    title: 'One connected team',
    detail: 'Product, cloud, security, CRM, and growth specialists share the same priorities, hand-offs, and release rhythm.',
  },
  {
    title: 'Continuity after launch',
    detail: 'The people who understand the system stay close to it, turning support insight into smarter, safer improvements.',
  },
];

const deliveryItems = [
  'One accountable US engagement lead',
  'A shared roadmap across product, platform, and security',
  'Release support that does not disappear after go-live',
];

export function CompanyIntroSection() {
  const reducedMotion = useReducedMotionPref();
  const lift = reducedMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="company-intro"
      data-nav-theme="dark"
      aria-label="Ferrissoft operating model"
      className="relative overflow-hidden border-t border-white/15 bg-[#08090C] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 studio-grid opacity-20" />
      <div aria-hidden="true" className="absolute left-[-10rem] top-1/4 h-80 w-80 rounded-full bg-[#315FAE]/20 blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={lift}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="flex items-center gap-3 text-sm font-medium text-[#C7D0DD]">
            <span className="h-px w-10 bg-[#D6B272]" aria-hidden="true" />
            The single-partner model
          </p>
          <h2 className="mt-7 max-w-xl font-display text-4xl font-semibold leading-[0.94] tracking-[-0.055em] text-[#F7F9FC] sm:text-6xl">
            One firm. One delivery path.
          </h2>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#C7D0DD] sm:text-lg sm:leading-8">
            Complex technology does not need a complicated vendor map. Ferrissoft brings the people responsible for the system into one accountable team.
          </p>
          <ul className="mt-8 space-y-3 border-l border-white/20 pl-5 text-sm leading-6 text-[#C7D0DD]">
            {deliveryItems.map((item) => (
              <li key={item} className="flex gap-2.5">
                <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B272]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="mt-9 inline-flex min-h-[44px] items-center gap-2 border-b-2 border-white pb-1 text-sm font-semibold text-white transition-colors hover:border-[#D6B272] hover:text-[#F7E5BB]"
          >
            Meet the firm
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="relative self-center lg:col-span-7">
        <motion.figure
          initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          whileInView={reducedMotion ? undefined : { opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden bg-[#101828] p-2 shadow-[16px_16px_0_#D6B272]"
        >
          <motion.img
            src="/images/studio-craft.jpg"
            alt="Ferrissoft enterprise software engineering workstation"
            initial={reducedMotion ? false : { scale: 1.08 }}
            whileInView={reducedMotion ? undefined : { scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[16/9] w-full object-cover"
          />
          <figcaption className="flex flex-col gap-1 px-3 py-4 text-sm text-[#D6DFED] sm:flex-row sm:items-center sm:justify-between">
            <span>Ferrissoft delivery workspace</span>
            <span className="text-[#F7E5BB]">NJ-led engineering</span>
          </figcaption>
        </motion.figure>
        <motion.figure
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: reducedMotion ? 0 : 0.45, duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-5 ml-auto w-[72%] overflow-hidden border border-white/15 bg-[#101828] p-2 sm:w-[48%] lg:absolute lg:-bottom-14 lg:-right-8 lg:mt-0 lg:w-[45%]"
        >
          <img
            src="/images/architectural-detail.jpg"
            alt="Architectural detail representing the discipline of Ferrissoft engineering"
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="px-2 py-2 text-xs font-medium text-[#D6DFED]">Secure foundations. Measurable delivery.</figcaption>
        </motion.figure>
        </div>
      </div>

      <motion.div
        initial={reducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        className="relative border-t border-white/15"
      >
        <div className="mx-auto grid max-w-7xl divide-y divide-white/15 px-4 sm:px-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {OPERATING_PRINCIPLES.map((principle, index) => (
            <motion.article
              key={principle.title}
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="text-sm tabular-nums text-[#D6B272]">0{index + 1}</span>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white transition-transform duration-200 group-hover:translate-x-1">{principle.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#C7D0DD]">{principle.detail}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
