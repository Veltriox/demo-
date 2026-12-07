import { Link } from 'react-router-dom';

interface FerrissoftLogoProps {
  compact?: boolean;
  asLink?: boolean;
  variant?: 'dark' | 'light' | 'auto';
  className?: string;
}

export function FerrissoftLogo({
  compact = false,
  asLink = true,
  variant = 'auto',
  className = '',
}: FerrissoftLogoProps) {
  const boxClass =
    variant === 'light'
      ? 'bg-[#1C1917] text-white'
      : variant === 'dark'
        ? 'bg-[#10182C] border border-white/15 text-white'
        : 'bg-[#1C1917] text-white dark:bg-[#10182C] border border-[var(--border-hairline)]';

  const titleClass =
    variant === 'light'
      ? 'text-[#1C1917]'
      : variant === 'dark'
        ? 'text-[#FAFAFA]'
        : 'th-ink';

  const subClass =
    variant === 'light'
      ? 'text-[#57534E]'
      : variant === 'dark'
        ? 'text-slate-400'
        : 'th-muted';

  const content = (
    <span className={`inline-flex items-center gap-3 group ${className}`}>
      <span
        className={`relative flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-sm transition-transform duration-200 group-hover:scale-[1.03] ${boxClass}`}
      >
        <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M8 13H56L51 22H22.5L27 29H40L35.8 36.5H27.2L23 44L8 13Z"
            fill="#F8FAFC"
          />
          <path d="M43 29H51.5L43.8 42.5H35.3L43 29Z" fill="#60A5FA" />
          <path d="M33.2 46H41.6L32 57L27.5 49.4L33.2 46Z" fill="#F8FAFC" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[1.05rem] font-bold tracking-tight ${titleClass}`}>
            Ferrissoft
          </span>
          <span className={`mt-1 text-[11px] font-medium tracking-wide ${subClass}`}>
            Technologies Inc.
          </span>
        </span>
      )}
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      to="/"
      className="inline-flex items-center rounded-sm"
      aria-label="Ferrissoft Technologies Inc. Home"
    >
      {content}
    </Link>
  );
}
