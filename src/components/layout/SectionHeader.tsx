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
}: SectionHeaderProps) {
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p
        className={`th-accent inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.18em] uppercase ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 bg-current" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="th-ink mt-3 font-display text-3xl font-bold leading-[1.04] tracking-tight sm:text-4xl lg:text-[2.75rem]">
        {title}{' '}
        {emphasis && <span className="th-accent">{emphasis}</span>}
      </h2>
      {description && (
        <p className="th-muted mt-3.5 text-sm leading-relaxed sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
