import { MessageCircleDashed } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export interface EmptyStateProps {
  heading: string;
  description: string;
  illustration?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ heading, description, illustration, action, className }: EmptyStateProps) {
  return (
    <section className={cn('flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface px-xl py-3xl text-center', className)}>
      <div className="mb-lg flex h-16 w-16 items-center justify-center rounded-full bg-muted text-action-brand">
        {illustration ?? <MessageCircleDashed aria-hidden="true" className="h-8 w-8" />}
      </div>
      <h3 className="font-urdu text-heading-3 font-semibold text-primary">{heading}</h3>
      <p className="mt-sm max-w-md font-naskh text-body-small text-subtle">{description}</p>
      {action && <div className="mt-xl">{action}</div>}
    </section>
  );
}
