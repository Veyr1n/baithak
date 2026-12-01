import type { ReactNode } from 'react';

export interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  children: ReactNode;
}

export function FormField({ label, htmlFor, required, helperText, error, children }: FormFieldProps) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="mb-sm block font-naskh text-body-small font-semibold text-primary">
          {label}
          {required && <span aria-hidden="true" className="ms-xs text-status-error">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p role="alert" className="mt-xs font-naskh text-body-small text-status-error">{error}</p>
      ) : (
        helperText && <p className="mt-xs font-naskh text-body-small text-subtle">{helperText}</p>
      )}
    </div>
  );
}
