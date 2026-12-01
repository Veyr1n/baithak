import { forwardRef, useId } from 'react';
import type { TextareaHTMLAttributes } from 'react';

import { cn } from '@/utils/cn';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  showCharacterCount?: boolean;
  autoResize?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    id,
    label,
    helperText,
    error,
    showCharacterCount = false,
    autoResize = false,
    maxLength,
    value,
    defaultValue,
    className,
    required,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const textareaId = id ?? `textarea-${generatedId}`;
  const helperId = `${textareaId}-helper`;
  const errorId = `${textareaId}-error`;
  const describedBy = [ariaDescribedBy, helperText && helperId, error && errorId]
    .filter(Boolean)
    .join(' ') || undefined;
  const textValue = value ?? defaultValue ?? '';
  const characterCount = typeof textValue === 'string' ? textValue.length : 0;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="mb-sm block font-naskh text-body-small font-semibold text-primary">
          {label}
          {required && <span aria-hidden="true" className="ms-xs text-status-error">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        required={required}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        className={cn(
          'focus-ring min-h-32 w-full rounded-sm border bg-[var(--input-background)] px-lg py-md font-naskh text-body-small text-primary placeholder:text-subtle',
          'border-border transition-colors duration-[var(--motion-duration-fast)] hover:border-focus focus:border-focus focus:outline-none focus:ring-4 focus:ring-focus-ring',
          'disabled:bg-muted disabled:text-disabled disabled:placeholder:text-disabled',
          autoResize ? 'resize-y' : 'resize-none',
          error && 'border-status-error focus:border-status-error focus:ring-status-error',
          className,
        )}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      <div className="mt-xs flex items-start justify-between gap-md">
        <div>
          {error ? (
            <p id={errorId} role="alert" className="font-naskh text-body-small text-status-error">
              {error}
            </p>
          ) : (
            helperText && (
              <p id={helperId} className="font-naskh text-body-small text-subtle">
                {helperText}
              </p>
            )
          )}
        </div>
        {showCharacterCount && maxLength && (
          <p className="shrink-0 font-naskh text-body-small text-subtle" aria-live="polite">
            {characterCount}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
});
