import {
  Code2,
  Flag,
  Headphones,
  Server,
  ShieldCheck,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react';
import type { ServiceIconKey } from '@/data/services';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

const ICON_MAP = {
  shield: ShieldCheck,
  server: Server,
  code: Code2,
  users: Users,
  trending: TrendingUp,
  headphones: Headphones,
  wrench: Wrench,
  flag: Flag,
} as const;

export function ServiceIcon({ name, className = 'h-6 w-6' }: ServiceIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
