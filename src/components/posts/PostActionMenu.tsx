import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { MoreHorizontal } from 'lucide-react';

import { APP_PATHS } from '@/constants/navigation';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/utils/cn';

export interface PostActionMenuProps {
  postId: string;
  isOwnPost: boolean;
  isSaved: boolean;
  canDelete?: boolean;
  onSave: () => void;
  onShare: () => void;
  onHide: () => void;
  onReport: () => void;
  onDelete: () => void;
}

interface MenuAction {
  id: string;
  label: string;
  disabled?: boolean;
  onSelect: () => void;
}

export function PostActionMenu({ postId, isOwnPost, isSaved, canDelete = false, onSave, onShare, onHide, onReport, onDelete }: PostActionMenuProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const actions = useMemo<MenuAction[]>(() => {
    const sharedActions: MenuAction[] = [
      { id: 'save', label: isSaved ? 'محفوظ شدہ فہرست سے ہٹائیں' : 'بات محفوظ کریں', onSelect: onSave },
      { id: 'share', label: 'بات آگے پہنچائیں', onSelect: onShare },
    ];

    if (isOwnPost) {
      return [
        { id: 'edit', label: 'بات میں تبدیلی کریں', onSelect: () => navigate(APP_PATHS.editPost(postId)) },
        ...sharedActions,
        { id: 'retract', label: 'بات واپس لے لیں', disabled: !canDelete, onSelect: onDelete },
      ];
    }

    return [
      ...sharedActions,
      { id: 'hide', label: 'یہ بات نہ دکھائیں', onSelect: onHide },
      { id: 'report', label: 'یہ بات ٹھیک نہیں', onSelect: onReport },
    ];
  }, [canDelete, isOwnPost, isSaved, navigate, onDelete, onHide, onReport, onSave, onShare, postId]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const closeOnOutsideInteraction = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        return;
      }

      const items = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? []).filter((item) => !item.disabled);
      if (!items.length) {
        return;
      }
      event.preventDefault();
      const currentIndex = items.indexOf(document.activeElement as HTMLButtonElement);
      if (event.key === 'Home') {
        items[0].focus();
      } else if (event.key === 'End') {
        items[items.length - 1].focus();
      } else {
        const direction = event.key === 'ArrowUp' ? -1 : 1;
        items[(currentIndex + direction + items.length) % items.length].focus();
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideInteraction);
    document.addEventListener('keydown', handleKeyDown);
    window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLButtonElement>('[role="menuitem"]:not([disabled])')?.focus();
    }, 0);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideInteraction);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <IconButton
        ref={triggerRef}
        icon={<MoreHorizontal aria-hidden="true" className="h-4 w-4" />}
        aria-label="مزید اختیارات"
        tooltip="مزید اختیارات"
        size="small"
        variant="subtle"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((current) => !current)}
      />
      {open && (
        <div className="absolute end-0 bottom-full z-30 mb-sm max-h-[min(24rem,calc(100vh-2rem))] w-[min(17rem,calc(100vw-2rem))] overflow-y-auto rounded-md border border-border bg-surface p-sm shadow-lg" role="menu" aria-label="بات کے اختیارات">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              role="menuitem"
              disabled={action.disabled}
              className={cn(
                'focus-ring block min-h-11 w-full rounded-sm px-md py-sm text-start font-naskh text-body-small text-primary hover:bg-muted',
                'disabled:cursor-not-allowed disabled:text-disabled disabled:hover:bg-transparent',
              )}
              onClick={() => {
                if (action.disabled) {
                  return;
                }
                setOpen(false);
                action.onSelect();
              }}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
