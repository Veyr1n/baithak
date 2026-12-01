import { LoaderCircle } from 'lucide-react';
import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type IconButtonVariant = 'default' | 'subtle' | 'outline' | 'destructive';
export type IconButtonSize = 'small' | 'medium' | 'large';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  'aria-label': string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  loading?: boolean;
  tooltip?: string;
}

const variantClasses: Record<IconButtonVariant, string> = {
  default: 'bg-action-primary text-on-primary hover:bg-action-primary-hover active:bg-action-primary-pressed',
  subtle: 'bg-muted text-secondary hover:bg-border active:bg-background-page',
  outline: 'border border-border bg-transparent text-secondary hover:border-focus hover:bg-muted',
  destructive: 'bg-status-error-subtle text-status-error hover:bg-status-error hover:text-on-error',
};

const sizeClasses: Record<IconButtonSize, string> = {
  small: 'h-10 w-10',
  medium: 'h-11 w-11',
  large: 'h-12 w-12',
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    icon,
    className,
    variant = 'subtle',
    size = 'medium',
    loading = false,
    disabled,
    tooltip,
    type = 'button',
    'aria-label': ariaLabel,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'focus-ring inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-[var(--motion-duration-fast)]',
        'disabled:pointer-events-none disabled:bg-muted disabled:text-disabled',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      title={tooltip ?? ariaLabel}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" /> : icon}
    </button>
  );
});
