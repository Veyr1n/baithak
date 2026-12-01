import { Check, X } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  icon?: ReactNode;
}

export function FilterChip({
  children,
  selected = false,
  removable = false,
  onRemove,
  icon,
  className,
  disabled,
  type = 'button',
  ...props
}: FilterChipProps) {
  const chipClassName = cn(
    'focus-ring inline-flex min-h-10 items-center gap-xs rounded-full border px-md py-xs font-naskh text-body-small transition-colors duration-[var(--motion-duration-fast)]',
    'disabled:pointer-events-none disabled:border-border disabled:bg-muted disabled:text-disabled',
    selected
      ? 'border-action-secondary bg-action-secondary text-on-secondary hover:bg-action-secondary-hover'
      : 'border-border bg-surface text-secondary hover:border-focus hover:bg-muted',
    className,
  );
  const chipContent = (
    <>
      {selected ? <Check aria-hidden="true" className="h-4 w-4" /> : icon}
      <span>{children}</span>
    </>
  );

  if (!removable) {
    return (
      <button type={type} className={chipClassName} aria-pressed={selected} disabled={disabled} {...props}>
        {chipContent}
      </button>
    );
  }

  return (
    <span className={cn('inline-flex items-center rounded-full', chipClassName)}>
      <button
        type={type}
        className="focus-ring inline-flex min-h-8 items-center gap-xs rounded-full bg-transparent pe-xs font-naskh text-body-small"
        aria-pressed={selected}
        disabled={disabled}
        {...props}
      >
        {chipContent}
      </button>
      <button
        type="button"
        className="focus-ring inline-flex min-h-8 min-w-8 items-center justify-center rounded-full hover:bg-black/10"
        aria-label="فلٹر ہٹائیں"
        disabled={disabled}
        onClick={onRemove}
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </span>
  );
}
