import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ActionButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'dark-solid' | 'light-outline' | 'ghost';
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ActionButtonProps['variant']>, string> = {
  primary:
    'bg-white text-[#08090C] font-semibold hover:bg-[#E2E8F0] active:bg-[#CBD5E1]',
  secondary:
    'bg-white/[0.06] text-white font-medium border border-white/25 hover:border-white hover:bg-white/[0.12]',
  'dark-solid':
    'bg-[#08090C] text-white font-semibold hover:bg-[#1E293B]',
  'light-outline':
    'bg-transparent text-[#08090C] font-semibold border border-[#08090C]/25 hover:border-[#08090C] hover:bg-black/[0.04]',
  ghost:
    'bg-transparent text-slate-300 font-medium border border-white/20 hover:border-white hover:text-white',
};

export function ActionButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  ariaLabel,
  disabled = false,
}: ActionButtonProps) {
  const baseClass = `inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm px-6 py-2.5 text-sm tracking-tight transition-all duration-150 select-none ${VARIANT_CLASSES[variant]} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClass} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={baseClass}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClass}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
