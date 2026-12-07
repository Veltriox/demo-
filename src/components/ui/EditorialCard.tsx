import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  tone?: 'dark' | 'ivory';
}

export function EditorialCard({
  children,
  className = '',
  interactive = true,
}: EditorialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative overflow-hidden ${
        interactive ? 'surface-carbon-hover' : 'surface-carbon'
      } ${className}`}
    >
      {interactive && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--accent-soft), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
