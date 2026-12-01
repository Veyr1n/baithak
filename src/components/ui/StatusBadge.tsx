import {
  BadgeCheck,
  Flame,
  LockKeyhole,
  Newspaper,
  Sparkles,
  TriangleAlert,
  XCircle,
} from 'lucide-react';
import type { ReactNode } from 'react';

import type { PostClassification } from '@/types';
import { cn } from '@/utils/cn';

export type StatusBadgeKind = PostClassification | 'trending' | 'locked' | 'new';
export type StatusBadgeSize = 'small' | 'medium';
export type StatusBadgeTone = 'subtle' | 'solid';

interface BadgeDefinition {
  label: string;
  icon: ReactNode;
  subtleClass: string;
  solidClass: string;
}

const badgeDefinitions: Record<StatusBadgeKind, BadgeDefinition> = {
  shugh: {
    label: 'شغل',
    icon: <Sparkles aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-neutral text-status-neutral',
    solidClass: 'bg-status-neutral text-on-primary',
  },
  afwah: {
    label: 'افواہ',
    icon: <TriangleAlert aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-warning text-status-warning',
    solidClass: 'bg-status-warning text-on-secondary',
  },
  'pakki-khabar': {
    label: 'پکی خبر',
    icon: <BadgeCheck aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-success text-status-success',
    solidClass: 'bg-status-success text-on-primary',
  },
  'jhoot-nikli': {
    label: 'جھوٹ نکلی',
    icon: <XCircle aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-error text-status-error',
    solidClass: 'bg-status-error text-on-error',
  },
  trending: {
    label: 'گرما گرم',
    icon: <Flame aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-warning text-status-warning',
    solidClass: 'bg-status-warning text-on-secondary',
  },
  locked: {
    label: 'اندر کی بات',
    icon: <LockKeyhole aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-neutral text-status-neutral',
    solidClass: 'bg-status-neutral text-on-primary',
  },
  new: {
    label: 'نئی بات',
    icon: <Newspaper aria-hidden="true" className="h-4 w-4" />,
    subtleClass: 'bg-status-subtle-success text-status-success',
    solidClass: 'bg-status-success text-on-primary',
  },
};

export interface StatusBadgeProps {
  kind: StatusBadgeKind;
  size?: StatusBadgeSize;
  tone?: StatusBadgeTone;
  label?: string;
  showIcon?: boolean;
  className?: string;
}

export function StatusBadge({
  kind,
  size = 'small',
  tone = 'subtle',
  label,
  showIcon = true,
  className,
}: StatusBadgeProps) {
  const definition = badgeDefinitions[kind];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-xs rounded-full font-naskh font-semibold',
        size === 'small' ? 'px-sm py-0.5 text-caption' : 'px-md py-xs text-body-small',
        tone === 'subtle' ? definition.subtleClass : definition.solidClass,
        className,
      )}
    >
      {showIcon && definition.icon}
      <span>{label ?? definition.label}</span>
    </span>
  );
}
