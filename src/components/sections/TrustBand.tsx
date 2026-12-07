import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion';
import { CORE_METRICS, TECH_STACK_GROUPS } from '@/data/company';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

function CountUpDisplay({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.45 });
  const reducedMotion = useReducedMotionPref();

  const isRatio = value.includes('/');
  const numericMatch = !isRatio ? value.match(/\d+/) : null;
  const targetNum = numericMatch ? parseInt(numericMatch[0], 10) : null;
  const hasLeadingZero = value.startsWith('0') && targetNum !== null && targetNum < 10;
  const suffix = value.replace(/^\d+/, '');
  const [displayNum, setDisplayNum] = useState<number>(targetNum ?? 0);

  useEffect(() => {
    if (reducedMotion || targetNum === null) return;
    if (!inView) {
      setDisplayNum(0);
      return;
    }
    const controls = animate(0, targetNum, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayNum(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, reducedMotion, targetNum]);

  if (reducedMotion || targetNum === null) {
    return <span ref={ref}>{value}</span>;
  }

  const formatted = hasLeadingZero ? `0${displayNum}` : `${displayNum}`;
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

export function TrustBand() {
  const bandRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  const lineScale = useTransform(scrollYProgress, [0.05, 0.5], [0.15, 1]);
  return (
    <section
      ref={bandRef}
      data-nav-theme="light"
      aria-label="Operational telemetry and stack"
      className="theme-light-section relative overflow-x-clip border-y border-white/15 bg-[#08090C] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-400 uppercase">
              CHAPTER // 02 · OPERATIONAL TELEMETRY
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              Measured Across Disciplines &amp; Geographies.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400">
            Production scale uniting software engineering, enterprise suites, cloud networks, and US governance.
          </p>
        </div>

        {/* Flat 1px Divided Telemetry Table */}
        <div className="grid grid-cols-1 divide-y divide-white/15 border border-white/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {CORE_METRICS.map((metric, idx) => (
            <div key={metric.label} className="bg-[#0B0D13] p-6 sm:p-7">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>SCALE // 0{idx + 1}</span>
                <span className="h-2 w-2 bg-emerald-400" aria-hidden="true" />
              </div>
              <p className="mt-4 font-display text-5xl font-bold tracking-tight text-white tabular-nums">
                <CountUpDisplay value={metric.value} />
              </p>
              <motion.div
                aria-hidden="true"
                style={reducedMotion ? undefined : { scaleX: lineScale, transformOrigin: '0% 50%' }}
                className="mt-4 h-[2px] w-full bg-blue-500"
              />
              <h3 className="mt-4 font-display text-sm font-bold tracking-wide text-white uppercase">
                {metric.label}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Sharp Architectural Tech Stack Index */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/12 border border-white/12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {TECH_STACK_GROUPS.map((group, idx) => (
            <div key={group.category} className="bg-[#08090C] p-5">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-blue-400 uppercase">
                STACK // 0{idx + 1}
              </p>
              <h3 className="mt-1.5 font-display text-sm font-bold text-white uppercase">
                {group.category}
              </h3>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-slate-300">
                {group.items.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
