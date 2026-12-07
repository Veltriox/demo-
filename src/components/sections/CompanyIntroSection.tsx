import { useEffect, useState } from 'react';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const OPERATING_PRINCIPLES = [
  { title: 'Direct accountability', detail: 'A New Jersey engagement lead keeps decisions, SLAs, communication, and IP governance clear from the first brief.' },
  { title: 'Connected delivery', detail: 'Product, cloud, security, CRM, and growth specialists work to one roadmap and one set of release priorities.' },
  { title: 'Continuity after launch', detail: 'The people who understand the system remain involved, turning operational insight into measured improvements.' },
];

const PHOTO_STORIES = [
  { image: '/images/studio-craft.jpg', alt: 'Ferrissoft enterprise software engineering workstation', label: 'Delivery workspace', caption: 'Engineering, product, and operations aligned to one delivery plan.' },
  { image: '/images/cinematic-horizon.jpg', alt: 'City network horizon representing Ferrissoft global delivery', label: 'Connected operations', caption: 'US-led governance with delivery capacity across ten-plus countries.' },
  { image: '/images/architectural-detail.jpg', alt: 'Architectural detail representing secure technology foundations', label: 'Secure foundations', caption: 'Deliberate infrastructure, clear controls, and dependable continuity.' },
] as const;

const deliveryItems = [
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
    const interval = window.setInterval(() => setActivePhoto((current) => (current + 1) % PHOTO_STORIES.length), 4600);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion]);

  return (
    <section id="company-intro" data-nav-theme="light" aria-label="Ferrissoft operating model" className="relative overflow-hidden border-t border-[#1C1917]/15 bg-[#F5F3EF] text-[#1C1917]">
      <div aria-hidden="true" className="absolute inset-0 studio-grid-light opacity-70" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 28 }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-5">
          <p className="flex items-center gap-3 text-sm font-medium text-[#57534E]"><span className="h-px w-10 bg-[#A16207]" aria-hidden="true" />The single-partner model</p>
          <h2 className="mt-7 max-w-xl font-display text-4xl font-semibold leading-[0.94] tracking-[-0.055em] text-[#1C1917] sm:text-6xl">One firm. One delivery path.</h2>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#57534E] sm:text-lg sm:leading-8">Ferrissoft brings the people responsible for your product, platform, and operations into one accountable delivery team.</p>
          <ul className="mt-8 space-y-3 border-l border-[#1C1917]/20 pl-5 text-sm leading-6 text-[#44403C]">{deliveryItems.map((item) => <li key={item} className="flex gap-2.5"><CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A16207]" aria-hidden="true" />{item}</li>)}</ul>
          <Link to="/about" className="mt-9 inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#1C1917] pb-1 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#A16207] hover:text-[#92400E]">Meet the firm <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </motion.div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} className="relative min-h-[28rem] sm:min-h-[34rem] lg:col-span-7" aria-label="Ferrissoft delivery photographs">
          {PHOTO_STORIES.map((photo, index) => {
            const position = (index - activePhoto + PHOTO_STORIES.length) % PHOTO_STORIES.length;
            const isVisible = position < 3;
            return (
              <motion.figure key={photo.image} animate={{ opacity: isVisible ? 1 - position * 0.18 : 0, x: position * 22, y: position * 18, rotate: position * 1.6, scale: 1 - position * 0.045, zIndex: 30 - position }} transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0 overflow-hidden border border-[#1C1917]/15 bg-white p-2 shadow-[10px_12px_0_rgba(161,98,7,0.24)]">
                <img src={photo.image} alt={photo.alt} className="h-full w-full object-cover" />
                <div aria-hidden="true" className="absolute inset-2 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-7 bottom-7 max-w-md text-white"><p className="text-xs font-semibold tracking-[0.13em] text-[#FDE68A]">{photo.label}</p><p className="mt-2 text-sm leading-6 text-[#F5F5F4] sm:text-base">{photo.caption}</p></figcaption>
              </motion.figure>
            );
          })}
          <div className="absolute bottom-5 left-5 z-40 flex gap-2"><span className="border border-[#1C1917]/15 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#44403C] backdrop-blur-sm">Photo {activePhoto + 1} of {PHOTO_STORIES.length}</span>{PHOTO_STORIES.map((photo, index) => <button key={photo.label} type="button" onClick={() => setActivePhoto(index)} aria-label={`Show ${photo.label} photograph`} aria-pressed={index === activePhoto} className={`h-2.5 w-7 cursor-pointer transition-colors ${index === activePhoto ? 'bg-[#A16207]' : 'bg-white/75 hover:bg-[#D6D3D1]'}`} />)}</div>
        </div>
      </div>

      <motion.div initial={reducedMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={{ visible: { transition: { staggerChildren: 0.12 } } }} className="relative border-t border-[#1C1917]/15 bg-white/50">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#1C1917]/15 px-4 sm:px-6 lg:grid-cols-3 lg:divide-x lg:divide-y-0">{OPERATING_PRINCIPLES.map((principle, index) => <motion.article key={principle.title} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: reducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }} className="group py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0"><span className="text-sm tabular-nums text-[#A16207]">0{index + 1}</span><h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#1C1917] transition-transform duration-200 group-hover:translate-x-1">{principle.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-[#57534E]">{principle.detail}</p></motion.article>)}</div>
      </motion.div>
    </section>
  );
}
