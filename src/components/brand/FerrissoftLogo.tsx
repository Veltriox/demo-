import { Link } from 'react-router-dom';

interface FerrissoftLogoProps {
  compact?: boolean;
  asLink?: boolean;
  variant?: 'dark' | 'light';
  className?: string;
}

export function FerrissoftLogo({
  compact = false,
  asLink = true,
  variant = 'dark',
  className = '',
}: FerrissoftLogoProps) {
  const isLightSurface = variant === 'light';

  const content = (
    <span className={`inline-flex items-center gap-3 group ${className}`}>
      <span
        className={`relative flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-[1.03] ${
          isLightSurface
            ? 'bg-[#0F172A] text-white'
            : 'bg-[#10182C] border border-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
        }`}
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
          <span
            className={`font-display text-[1.05rem] font-bold tracking-tight ${
              isLightSurface ? 'text-[#111113]' : 'text-[#FAFAFA]'
            }`}
          >
            Ferrissoft
          </span>
          <span
            className={`mt-1 text-[11px] font-medium tracking-wide ${
              isLightSurface ? 'text-[#52525B]' : 'text-[#A1A1AA]'
            }`}
          >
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
      className="inline-flex items-center rounded-md"
      aria-label="Ferrissoft Technologies Inc. Home"
    >
      {content}
    </Link>
  );
}
