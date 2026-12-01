import { Check } from 'lucide-react';
import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { id, label, description, error, className, ...props },
  ref,
) {
  const generatedId = useId();
  const checkboxId = id ?? `checkbox-${generatedId}`;
  const descriptionId = `${checkboxId}-description`;
  const errorId = `${checkboxId}-error`;

  return (
    <div className={cn('flex items-start gap-md', className)}>
      <span className="relative mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          id={checkboxId}
          type="checkbox"
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          aria-describedby={error ? errorId : description ? descriptionId : undefined}
          aria-invalid={error ? true : undefined}
          {...props}
        />
        <span aria-hidden="true" className="pointer-events-none flex h-5 w-5 items-center justify-center rounded-xs border-2 border-border bg-surface text-transparent transition-colors peer-checked:border-action-primary peer-checked:bg-action-primary peer-checked:text-on-primary peer-focus-visible:ring-4 peer-focus-visible:ring-focus-ring peer-disabled:bg-muted peer-disabled:text-disabled">
          <Check className="h-3.5 w-3.5" />
        </span>
      </span>
      <span className="font-naskh">
        <label htmlFor={checkboxId} className="cursor-pointer text-body-small font-semibold text-primary peer-disabled:cursor-not-allowed">
          {label}
        </label>
        {description && <span id={descriptionId} className="mt-0.5 block text-body-small text-subtle">{description}</span>}
        {error && <span id={errorId} role="alert" className="mt-0.5 block text-body-small text-status-error">{error}</span>}
      </span>
    </div>
  );
});
