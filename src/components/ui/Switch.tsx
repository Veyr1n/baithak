import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { id, label, description, className, ...props },
  ref,
) {
  const generatedId = useId();
  const switchId = id ?? `switch-${generatedId}`;
  const descriptionId = `${switchId}-description`;

  return (
    <label htmlFor={switchId} className={cn('flex cursor-pointer items-center justify-between gap-lg font-naskh', className)}>
      <span>
        <span className="block text-body-small font-semibold text-primary">{label}</span>
        {description && <span id={descriptionId} className="mt-0.5 block text-body-small text-subtle">{description}</span>}
      </span>
      <span className="relative inline-flex h-7 w-12 shrink-0 items-center">
        <input
          ref={ref}
          id={switchId}
          type="checkbox"
          role="switch"
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          aria-describedby={description ? descriptionId : undefined}
          {...props}
        />
        <span aria-hidden="true" className="pointer-events-none h-6 w-11 rounded-full bg-border transition-colors peer-checked:bg-action-primary peer-focus-visible:ring-4 peer-focus-visible:ring-focus-ring peer-disabled:bg-muted" />
        <span aria-hidden="true" className="pointer-events-none absolute start-1 h-4 w-4 rounded-full bg-surface shadow-sm transition-transform peer-checked:translate-x-5 rtl:peer-checked:-translate-x-5 peer-disabled:bg-disabled" />
      </span>
    </label>
  );
});
