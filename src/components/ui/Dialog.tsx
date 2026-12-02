import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';

import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/utils/cn';

export type DialogTone = 'default' | 'information' | 'warning' | 'destructive';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  tone?: DialogTone;
  closeOnOverlayClick?: boolean;
}

const toneClasses: Record<DialogTone, string> = {
  default: 'border-border',
  information: 'border-status-success',
  warning: 'border-status-warning',
  destructive: 'border-status-error',
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  tone = 'default',
  closeOnOverlayClick = true,
}: DialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    previousActiveElement.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusableSelector =
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusFirstElement = () => {
      const firstFocusable = dialogRef.current?.querySelector<HTMLElement>(focusableSelector);
      firstFocusable?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(focusFirstElement, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousActiveElement.current?.focus();
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[var(--color-overlay)] p-lg sm:p-xl"
      role="presentation"
    >
      <div
        className="fixed inset-0"
        aria-hidden="true"
        onClick={closeOnOverlayClick ? onClose : undefined}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          'relative z-10 my-auto flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border-2 bg-surface shadow-lg',
          toneClasses[tone],
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-lg border-b border-border px-xl py-lg">
          <div>
            <h2 id={titleId} className="font-urdu text-heading-3 font-semibold text-primary">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="mt-xs font-naskh text-body-small text-subtle">
                {description}
              </p>
            )}
          </div>
          <IconButton icon={<X aria-hidden="true" className="h-5 w-5" />} aria-label="بند کریں" onClick={onClose} />
        </div>
        {children && (
          <div className="min-h-0 flex-1 overflow-y-auto px-xl py-lg">
            {children}
          </div>
        )}
        {footer && (
          <div className="flex shrink-0 flex-wrap justify-start gap-md border-t border-border bg-surface px-xl py-lg">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
