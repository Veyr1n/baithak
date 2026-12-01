import { ChevronDown } from 'lucide-react';
import { forwardRef, useId } from 'react';
import type { SelectHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id,
    label,
    helperText,
    error,
    options,
    placeholder,
    className,
    required,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? `select-${generatedId}`;
  const helperId = `${selectId}-helper`;
  const errorId = `${selectId}-error`;
  const describedBy = [ariaDescribedBy, helperText && helperId, error && errorId]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="mb-sm block font-naskh text-body-small font-semibold text-primary">
          {label}
          {required && <span aria-hidden="true" className="ms-xs text-status-error">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          required={required}
          className={cn(
            'focus-ring min-h-11 w-full appearance-none rounded-sm border bg-[var(--input-background)] px-lg py-sm pe-10 font-naskh text-body-small text-primary',
            'border-border transition-colors duration-[var(--motion-duration-fast)] hover:border-focus focus:border-focus focus:outline-none focus:ring-4 focus:ring-focus-ring',
            'disabled:bg-muted disabled:text-disabled',
            error && 'border-status-error focus:border-status-error focus:ring-status-error',
            className,
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-md my-auto h-5 w-5 text-subtle" />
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
