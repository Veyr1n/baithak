import { GOSSIP_ROOMS } from '@/constants/room-config';
import { APP_PATHS, MAIN_NAVIGATION, ROOM_ICON_MAP } from '@/constants/navigation';
import { NavigationItem } from '@/components/layout/NavigationItem';
import { cn } from '@/utils/cn';

export interface NavigationSidebarProps {
  onNavigate?: () => void;
  mobile?: boolean;
}

export function NavigationSidebar({ onNavigate, mobile = false }: NavigationSidebarProps) {
  return (
    <aside
      className={cn(
        mobile
          ? 'w-full'
          : 'hidden self-stretch border-e border-border bg-surface/70 px-md py-xl lg:block',
      )}
      aria-label="بیٹھک کی بنیادی راہ داری"
    >
      <nav className="sticky top-lg" aria-label="بنیادی راستے">
        <div className="space-y-xs">
          {MAIN_NAVIGATION.map((item) => (
            <NavigationItem key={item.id} {...item} onNavigate={onNavigate} />
          ))}
        </div>
        <div className="my-lg h-px bg-border" />
        <h2 className="px-lg pb-sm font-urdu text-title-large font-semibold text-primary">کمرے</h2>
        <div className="space-y-xs">
          {GOSSIP_ROOMS.map((room) => (
            <NavigationItem
              key={room.id}
              label={room.title}
              to={APP_PATHS.room(room.id)}
              icon={ROOM_ICON_MAP[room.id]}
              end
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </nav>
    </aside>
  );
}
