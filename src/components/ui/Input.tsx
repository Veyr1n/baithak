import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  endIconInteractive?: boolean;
  direction?: 'rtl' | 'ltr' | 'auto';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    helperText,
    error,
    startIcon,
    endIcon,
    endIconInteractive = false,
    className,
    required,
    direction = 'rtl',
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? `input-${generatedId}`;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = [ariaDescribedBy, helperText && helperId, error && errorId]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-sm block font-naskh text-body-small font-semibold text-primary">
          {label}
          {required && <span aria-hidden="true" className="ms-xs text-status-error">*</span>}
        </label>
      )}
      <div className="relative">
        {startIcon && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 start-md flex items-center text-subtle">
            {startIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          dir={direction}
          required={required}
          className={cn(
            'focus-ring min-h-11 w-full rounded-sm border bg-[var(--input-background)] px-lg py-sm font-naskh text-body-small text-primary placeholder:text-subtle',
            'border-border transition-colors duration-[var(--motion-duration-fast)] hover:border-focus focus:border-focus focus:outline-none focus:ring-4 focus:ring-focus-ring',
            'disabled:bg-muted disabled:text-disabled disabled:placeholder:text-disabled',
            'read-only:bg-muted',
            Boolean(startIcon) && 'ps-10',
            Boolean(endIcon) && 'pe-10',
            error && 'border-status-error focus:border-status-error focus:ring-status-error',
            direction === 'ltr' && 'text-left',
            className,
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        />
        {endIcon && (
          <span aria-hidden={!endIconInteractive} className={cn('absolute inset-y-0 end-md flex items-center text-subtle', !endIconInteractive && 'pointer-events-none')}>
            {endIcon}
          </span>
        )}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-xs font-naskh text-body-small text-status-error">
          {error}
        </p>
      ) : (
        helperText && (
          <p id={helperId} className="mt-xs font-naskh text-body-small text-subtle">
            {helperText}
          </p>
        )
      )}
    </div>
  );
});
