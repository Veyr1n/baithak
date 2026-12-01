import { CheckCircle2, Info, TriangleAlert, X, XCircle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { ToastContext } from '@/context/toast-context';
import type { ToastInput, ToastItem, ToastVariant } from '@/context/toast-context';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/utils/cn';

const toastIcons: Record<ToastVariant, typeof Info> = {
  success: CheckCircle2,
  error: XCircle,
  warning: TriangleAlert,
  information: Info,
};

const toastClasses: Record<ToastVariant, string> = {
  success: 'border-status-success bg-status-subtle-success text-status-success',
  error: 'border-status-error bg-status-subtle-error text-status-error',
  warning: 'border-status-warning bg-status-subtle-warning text-status-warning',
  information: 'border-focus bg-surface text-secondary',
};

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: () => void }) {
  const Icon = toastIcons[toast.variant ?? 'information'];

  return (
    <div
      className={cn('flex w-full max-w-sm items-start gap-md rounded-md border-2 px-lg py-md shadow-md', toastClasses[toast.variant ?? 'information'])}
      role={toast.variant === 'error' ? 'alert' : 'status'}
    >
      <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="font-naskh text-body-small font-semibold">{toast.title}</p>
        {toast.description && <p className="mt-xs font-naskh text-body-small text-primary">{toast.description}</p>}
        {toast.action && (
          <button
            type="button"
            className="focus-ring mt-sm rounded-sm font-naskh text-body-small font-semibold underline underline-offset-4"
            onClick={() => {
              toast.action?.onClick();
              onDismiss();
            }}
          >
            {toast.action.label}
          </button>
        )}
      </div>
      <IconButton
        icon={<X aria-hidden="true" className="h-4 w-4" />}
        aria-label="اطلاع بند کریں"
        size="small"
        variant="subtle"
        onClick={onDismiss}
        className="h-8 w-8 bg-transparent"
      />
    </div>
  );
}

export function ToastProvider({ children }: PropsWithChildren) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<string, number>());

  const dismissToast = useCallback((id: string) => {
    setToasts((currentToasts) => currentToasts.filter((toast) => toast.id !== id));
    const timer = timers.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    (toast: ToastInput) => {
      const id = `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const item = { ...toast, id };
      setToasts((currentToasts) => [...currentToasts, item]);
      const duration = toast.duration ?? 4500;
      if (duration > 0) {
        const timer = window.setTimeout(() => dismissToast(id), duration);
        timers.current.set(id, timer);
      }
      return id;
    },
    [dismissToast],
  );

  useEffect(() => {
    const timersToClear = timers.current;

    return () => {
      timersToClear.forEach((timer) => window.clearTimeout(timer));
      timersToClear.clear();
    };
  }, []);

  const contextValue = useMemo(() => ({ showToast, dismissToast }), [dismissToast, showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="pointer-events-none fixed inset-x-lg bottom-lg z-50 flex flex-col items-center gap-md sm:items-start" aria-live="polite" aria-atomic="false">
        {toasts.map((toast) => (
          <div key={toast.id} className="pointer-events-auto w-full sm:w-auto">
            <ToastCard toast={toast} onDismiss={() => dismissToast(toast.id)} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
