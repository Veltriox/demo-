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
      aria-label="Operational telemetry and stack"
      className="th-page th-border relative overflow-x-clip border-y py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="th-accent font-mono text-xs font-semibold tracking-[0.18em] uppercase">
              CHAPTER // 02 · OPERATIONAL TELEMETRY
            </p>
            <h2 className="th-ink mt-3 font-display text-3xl font-bold tracking-tight uppercase sm:text-4xl">
              Measured Across Disciplines &amp; Geographies.
            </h2>
          </div>
          <p className="th-muted max-w-sm text-sm">
            Production scale uniting software engineering, enterprise suites, cloud networks, and US governance.
          </p>
        </div>

        {/* 1px Divided Metric Grid */}
        <div className="th-border th-divide grid grid-cols-1 divide-y border sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {CORE_METRICS.map((metric, idx) => (
            <div key={metric.label} className="th-card p-6 sm:p-7">
              <div className="th-muted flex items-center justify-between font-mono text-[11px]">
                <span>SCALE // 0{idx + 1}</span>
                <span className="h-2 w-2 bg-emerald-500" aria-hidden="true" />
              </div>
              <p className="th-ink mt-4 font-display text-5xl font-bold tracking-tight tabular-nums">
                <CountUpDisplay value={metric.value} />
              </p>
              <motion.div
                aria-hidden="true"
                style={reducedMotion ? undefined : { scaleX: lineScale, transformOrigin: '0% 50%' }}
                className="th-accent-bg mt-4 h-[2px] w-full"
              />
              <h3 className="th-ink mt-4 font-display text-sm font-bold tracking-wide uppercase">
                {metric.label}
              </h3>
              <p className="th-muted mt-1.5 text-xs leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Stack Index */}
        <div className="th-border th-divide mt-10 grid grid-cols-1 divide-y border sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {TECH_STACK_GROUPS.map((group, idx) => (
            <div key={group.category} className="th-band p-5">
              <p className="th-accent font-mono text-[10px] font-semibold tracking-wider uppercase">
                STACK // 0{idx + 1}
              </p>
              <h3 className="th-ink mt-1.5 font-display text-sm font-bold uppercase">
                {group.category}
              </h3>
              <ul className="th-ink-2 mt-3 space-y-1.5 font-mono text-xs">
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
