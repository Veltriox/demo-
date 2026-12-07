interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  emphasis?: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'ivory' | 'navy';
}

export function SectionHeader({
  eyebrow,
  title,
  emphasis,
  description,
  align = 'left',
  tone = 'dark',
}: SectionHeaderProps) {
  const centered = align === 'center';
  const isIvory = tone === 'ivory';
  const isNavy = tone === 'navy';

  const eyebrowClass = isIvory
    ? 'text-[#2563EB]'
    : isNavy
      ? 'text-sky-300'
      : 'text-blue-400';

  const headingClass = isIvory ? 'text-[#08090C]' : 'text-white';
  const emphasisClass = isIvory
    ? 'text-[#2563EB]'
    : isNavy
      ? 'text-sky-300'
      : 'text-blue-400';
  const bodyClass = isIvory ? 'text-[#475569]' : 'text-slate-300';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p
        className={`inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.18em] uppercase ${eyebrowClass} ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2
        className={`mt-3 font-display text-3xl font-bold leading-[1.04] tracking-tight sm:text-4xl lg:text-[2.95rem] ${headingClass}`}
      >
        {title}{' '}
        {emphasis && <span className={emphasisClass}>{emphasis}</span>}
      </h2>
      {description && (
        <p className={`mt-4 text-sm leading-relaxed sm:text-base ${bodyClass}`}>
          {description}
        </p>
      )}
    </div>
  );
}
