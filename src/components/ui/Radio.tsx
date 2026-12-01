import { Circle } from 'lucide-react';
import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { id, label, description, className, ...props },
  ref,
) {
  const generatedId = useId();
  const radioId = id ?? `radio-${generatedId}`;
  const descriptionId = `${radioId}-description`;

  return (
    <label htmlFor={radioId} className={cn('flex cursor-pointer items-start gap-md font-naskh', className)}>
      <span className="relative mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          id={radioId}
          type="radio"
          className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          aria-describedby={description ? descriptionId : undefined}
          {...props}
        />
        <span aria-hidden="true" className="pointer-events-none flex h-5 w-5 items-center justify-center rounded-full border-2 border-border bg-surface text-transparent transition-colors peer-checked:border-action-primary peer-checked:text-action-primary peer-focus-visible:ring-4 peer-focus-visible:ring-focus-ring peer-disabled:bg-muted peer-disabled:text-disabled">
          <Circle className="h-2.5 w-2.5 fill-current" />
        </span>
      </span>
      <span>
        <span className="block text-body-small font-semibold text-primary">{label}</span>
        {description && <span id={descriptionId} className="mt-0.5 block text-body-small text-subtle">{description}</span>}
      </span>
    </label>
  );
});
