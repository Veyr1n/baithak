import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type CardVariant = 'default' | 'elevated' | 'interactive' | 'outlined' | 'highlighted';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  as?: 'article' | 'div' | 'section';
}

const cardVariants: Record<CardVariant, string> = {
  default: 'border border-border bg-surface shadow-none',
  elevated: 'border border-border bg-surface shadow-sm',
  interactive: 'border border-border bg-surface shadow-none hover:-translate-y-0.5 hover:border-focus hover:shadow-sm',
  outlined: 'border-2 border-border bg-transparent shadow-none',
  highlighted: 'border border-action-secondary bg-surface shadow-sm ring-1 ring-action-secondary',
};

export function Card({
  children,
  variant = 'default',
  as: Element = 'div',
  className,
  ...props
}: CardProps) {
  return (
    <Element
      className={cn(
        'rounded-lg transition-[border-color,box-shadow,transform] duration-[var(--motion-duration-normal)]',
        cardVariants[variant],
        variant === 'interactive' && 'cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </Element>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex items-start justify-between gap-lg px-xl pt-xl', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn('font-urdu text-heading-3 font-semibold text-primary', className)}>{children}</h3>;
}

export function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('font-naskh text-body-small text-subtle', className)}>{children}</p>;
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('px-xl py-lg', className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-wrap items-center gap-md border-t border-border px-xl py-lg', className)}>{children}</div>;
}
