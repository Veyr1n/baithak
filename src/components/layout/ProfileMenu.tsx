import { ChevronDown, Settings, UserRound } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/utils/cn';
import { useBaithak } from '@/hooks/useBaithak';

const menuItems = [
  { label: 'میرا ڈیرہ', to: APP_PATHS.profile, icon: UserRound },
  { label: 'محفوظ شدہ باتیں', to: APP_PATHS.saved, icon: UserRound },
  { label: 'پیالیوں کا حساب', to: APP_PATHS.wallet, icon: UserRound },
  { label: 'ترتیبات', to: APP_PATHS.settings, icon: Settings },
  { label: 'اپنی پہچان چنیں', to: APP_PATHS.welcome, icon: UserRound },
];

export function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuItemRef = useRef<HTMLAnchorElement>(null);
  const location = useLocation();
  const { currentUser } = useBaithak();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => firstMenuItemRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        className="focus-ring inline-flex min-h-11 items-center gap-sm rounded-full border border-border bg-surface px-sm py-xs text-secondary hover:border-focus hover:bg-muted"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${currentUser.displayName} کا مینو`}
        onClick={() => setOpen((current) => !current)}
      >
        <Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="sm" />
        <span className="hidden max-w-24 truncate font-naskh text-body-small font-semibold sm:inline">{currentUser.displayName}</span>
        <ChevronDown aria-hidden="true" className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="absolute end-0 top-full z-40 mt-sm w-64 rounded-lg border border-border bg-surface p-sm shadow-md" role="menu" aria-label="صارف کا مینو">
          <div className="mb-sm flex items-center gap-md border-b border-border px-md py-sm">
            <Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="md" />
            <div className="min-w-0"><p className="truncate font-naskh text-body-small font-semibold text-primary">{currentUser.displayName}</p><p className="font-naskh text-caption text-subtle">بیٹھک کے رکن</p></div>
          </div>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                ref={index === 0 ? firstMenuItemRef : undefined}
                to={item.to}
                role="menuitem"
                className="focus-ring flex min-h-11 items-center gap-md rounded-md px-md py-sm font-naskh text-body-small text-secondary hover:bg-muted hover:text-primary"
                onClick={() => setOpen(false)}
              >
                <Icon aria-hidden="true" className="h-5 w-5 text-action-brand" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
