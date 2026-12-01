import { Bookmark, House, Plus, UserRound } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { cn } from '@/utils/cn';

export interface MobileNavigationProps {
  onRoomsOpen: () => void;
}

export function MobileNavigation({ onRoomsOpen }: MobileNavigationProps) {
  const location = useLocation();
  const roomsActive = location.pathname.startsWith('/rooms/');
  const itemClass = ({ isActive }: { isActive: boolean }) => cn(
    'focus-ring flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-xs py-xs font-naskh text-caption',
    isActive ? 'font-semibold text-action-primary' : 'text-subtle hover:bg-muted hover:text-secondary',
  );

  return (
    <nav className="mobile-navigation fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-sm pt-sm shadow-lg lg:hidden" aria-label="موبائل نیویگیشن">
      <div className="mx-auto flex max-w-lg items-end gap-xs">
        <NavLink to={APP_PATHS.home} end className={itemClass}><House aria-hidden="true" className="h-5 w-5" /><span>صحن</span></NavLink>
        <button type="button" className={cn(itemClass({ isActive: roomsActive }))} aria-expanded={roomsActive} onClick={onRoomsOpen}><span className="flex h-5 w-5 items-center justify-center text-lg leading-none">ک</span><span>کمرے</span></button>
        <NavLink to={APP_PATHS.create} end className="focus-ring relative -mt-5 flex h-14 w-14 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border-4 border-surface bg-action-primary font-naskh text-caption font-semibold text-on-primary shadow-md"><Plus aria-hidden="true" className="h-5 w-5" /><span>سنائیں</span></NavLink>
        <NavLink to={APP_PATHS.saved} end className={itemClass}><Bookmark aria-hidden="true" className="h-5 w-5" /><span>محفوظ</span></NavLink>
        <NavLink to={APP_PATHS.profile} end className={itemClass}><UserRound aria-hidden="true" className="h-5 w-5" /><span>میرا ڈیرہ</span></NavLink>
      </div>
    </nav>
  );
}
