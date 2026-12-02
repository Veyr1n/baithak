import { Settings, UserRound } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Avatar } from '@/components/ui/Avatar';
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
        className="focus-ring inline-flex h-11 items-center justify-center gap-sm rounded-full border-2 border-[#e0a83b] bg-[#5c3319] px-lg text-[#fff8eb] shadow-sm transition-colors hover:bg-[#6e3e20]"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="میرا ڈیرہ مینو"
        onClick={() => setOpen((current) => !current)}
      >
        <span className="whitespace-nowrap font-naskh text-body-small font-bold leading-normal">میرا ڈیرہ</span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#fff8eb] text-[#4e2a14]">
          <UserRound aria-hidden="true" className="h-4 w-4" />
        </span>
      </button>

      {open && (
        <div className="absolute end-0 top-full z-40 mt-sm w-64 rounded-lg border border-border bg-surface p-sm shadow-md" role="menu" aria-label="صارف کا مینو">
          <div className="mb-sm flex items-center gap-md border-b border-border px-md py-sm">
            <Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="md" />
            <div className="min-w-0">
              <p className="truncate font-naskh text-body-small font-semibold text-primary">{currentUser.displayName}</p>
              <p className="font-naskh text-caption text-subtle">بیٹھک کے رکن</p>
            </div>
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
