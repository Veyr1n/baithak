import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import type { Room } from '@/types';

export function RoomBreadcrumb({ room }: { room: Room }) {
  return (
    <nav aria-label="صفحہ راستہ" className="font-naskh text-body-small text-subtle">
      <ol className="flex flex-wrap items-center gap-xs">
        <li><Link to={APP_PATHS.home} className="focus-ring rounded-sm hover:text-action-primary">صحن</Link></li>
        <li aria-hidden="true"><ChevronLeft className="h-4 w-4" /></li>
        <li aria-current="page" className="font-semibold text-secondary">{room.title}</li>
      </ol>
    </nav>
  );
}
