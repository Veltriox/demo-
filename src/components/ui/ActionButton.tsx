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
  primary: 'th-btn-primary font-semibold',
  secondary: 'th-btn-secondary font-medium',
  'dark-solid': 'th-btn-primary font-semibold',
  'light-outline': 'th-btn-secondary font-semibold',
  ghost: 'th-btn-secondary font-medium',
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
