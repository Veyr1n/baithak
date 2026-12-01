import { LoaderCircle } from 'lucide-react';
import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'brand'
  | 'outline'
  | 'ghost'
  | 'destructive';

export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-action-primary text-on-primary hover:bg-action-primary-hover active:bg-action-primary-pressed',
  secondary:
    'bg-action-secondary text-on-secondary hover:bg-action-secondary-hover active:bg-action-secondary-pressed',
  brand: 'bg-action-brand text-on-brand hover:bg-action-brand-hover active:bg-action-brand-pressed',
  outline:
    'border border-border bg-transparent text-primary hover:border-focus hover:bg-muted active:bg-background-page',
  ghost: 'bg-transparent text-secondary hover:bg-muted active:bg-background-page',
  destructive:
    'bg-status-error text-on-error hover:brightness-95 active:brightness-90',
};

const sizeClasses: Record<ButtonSize, string> = {
  small: 'min-h-10 px-md py-xs text-body-small',
  medium: 'min-h-11 px-lg py-sm text-body-small',
  large: 'min-h-12 px-xl py-md text-body',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    className,
    variant = 'primary',
    size = 'medium',
    loading = false,
    fullWidth = false,
    startIcon,
    endIcon,
    disabled,
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'focus-ring inline-flex items-center justify-center gap-sm rounded-md font-naskh font-semibold transition-colors duration-[var(--motion-duration-fast)]',
        'disabled:pointer-events-none disabled:bg-muted disabled:text-disabled',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" /> : startIcon}
      <span>{children}</span>
      {!loading && endIcon}
    </button>
  );
});
