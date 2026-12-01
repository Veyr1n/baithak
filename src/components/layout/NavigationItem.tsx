import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import { cn } from '@/utils/cn';

export interface NavigationItemProps {
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
  count?: number;
  disabled?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function NavigationItem({
  label,
  to,
  icon: Icon,
  end = false,
  count,
  disabled = false,
  onNavigate,
  className,
}: NavigationItemProps) {
  if (disabled) {
    return (
      <span className={cn('flex min-h-11 items-center gap-md rounded-md px-lg py-sm font-naskh text-body-small text-disabled', className)} aria-disabled="true">
        <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {count !== undefined && <span className="font-mono text-caption" dir="ltr">{count}</span>}
      </span>
    );
  }

  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) => cn(
        'focus-ring group flex min-h-11 items-center gap-md rounded-md px-lg py-sm font-naskh text-body-small transition-colors duration-[var(--motion-duration-fast)]',
        isActive
          ? 'bg-action-secondary font-semibold text-on-secondary shadow-sm'
          : 'text-secondary hover:bg-muted hover:text-primary',
        className,
      )}
    >
      {({ isActive }) => (
        <>
          <Icon aria-hidden="true" className={cn('h-5 w-5 shrink-0', isActive ? 'text-on-secondary' : 'text-action-brand')} />
          <span className="min-w-0 flex-1 truncate">{label}</span>
          {count !== undefined && <span className="font-mono text-caption" dir="ltr">{count}</span>}
        </>
      )}
    </NavLink>
  );
}
