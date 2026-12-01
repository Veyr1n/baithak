import { Coffee } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

import { GOSSIP_ROOMS } from '@/constants/room-config';
import { ROOM_ICON_MAP } from '@/constants/navigation';
import { cn } from '@/utils/cn';

export interface CategoryChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  roomId: string;
  selected?: boolean;
}

export function CategoryChip({ roomId, selected = false, className, ...props }: CategoryChipProps) {
  const room = GOSSIP_ROOMS.find((item) => item.id === roomId);
  const Icon = ROOM_ICON_MAP[roomId] ?? Coffee;

  if (!room) {
    return null;
  }

  return (
    <button
      type="button"
      className={cn(
        'focus-ring inline-flex min-h-11 items-center gap-sm rounded-full border px-lg py-sm font-naskh text-body-small transition-colors duration-[var(--motion-duration-fast)]',
        selected
          ? 'border-action-secondary bg-action-secondary text-on-secondary'
          : 'border-border bg-surface text-secondary hover:border-focus hover:bg-muted',
        'disabled:pointer-events-none disabled:border-border disabled:bg-muted disabled:text-disabled',
        className,
      )}
      aria-pressed={selected}
      {...props}
    >
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span>{room.title}</span>
    </button>
  );
}
