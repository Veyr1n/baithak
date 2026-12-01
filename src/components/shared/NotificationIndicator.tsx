import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { IconButton } from '@/components/ui/IconButton';
import { useBaithak } from '@/hooks/useBaithak';

export interface NotificationIndicatorProps {
  unreadCount?: number;
}

export function NotificationIndicator({ unreadCount }: NotificationIndicatorProps) {
  const { unreadNotifications } = useBaithak();
  const displayedUnreadCount = unreadCount ?? unreadNotifications;
  const navigate = useNavigate();
  const compactCount = displayedUnreadCount > 99 ? '99+' : displayedUnreadCount;
  const label = displayedUnreadCount > 0 ? `اطلاعات، ${compactCount} نئی` : 'اطلاعات';

  return (
    <span className="relative inline-flex">
      <IconButton
        icon={<Bell aria-hidden="true" className="h-5 w-5" />}
        aria-label={label}
        tooltip="اطلاعات"
        variant="subtle"
        onClick={() => navigate(APP_PATHS.notifications)}
      />
      {displayedUnreadCount > 0 && (
        <span className="pointer-events-none absolute -end-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-status-error px-1 font-mono text-[10px] font-bold text-on-error" aria-label={`${compactCount} نئی اطلاعات`}>
          {compactCount}
        </span>
      )}
    </span>
  );
}
