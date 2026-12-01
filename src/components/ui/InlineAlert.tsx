import { CheckCircle2, Info, TriangleAlert, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type InlineAlertVariant = 'success' | 'information' | 'warning' | 'error';

export interface InlineAlertProps {
  variant?: InlineAlertVariant;
  title: string;
  children?: ReactNode;
  className?: string;
}

const alertDefinitions = {
  success: { icon: CheckCircle2, classes: 'border-status-success bg-status-subtle-success text-status-success', role: 'status' },
  information: { icon: Info, classes: 'border-focus bg-surface text-secondary', role: 'status' },
  warning: { icon: TriangleAlert, classes: 'border-status-warning bg-status-subtle-warning text-status-warning', role: 'status' },
  error: { icon: XCircle, classes: 'border-status-error bg-status-subtle-error text-status-error', role: 'alert' },
} as const;

export function InlineAlert({ variant = 'information', title, children, className }: InlineAlertProps) {
  const definition = alertDefinitions[variant];
  const Icon = definition.icon;

  return (
    <div className={cn('flex items-start gap-md rounded-md border-2 px-lg py-md', definition.classes, className)} role={definition.role}>
      <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
      <div>
        <p className="font-naskh text-body-small font-semibold">{title}</p>
        {children && <div className="mt-xs font-naskh text-body-small text-primary">{children}</div>}
      </div>
    </div>
  );
}
