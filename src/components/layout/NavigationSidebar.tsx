import { GOSSIP_ROOMS } from '@/constants/room-config';
import { APP_PATHS, MAIN_NAVIGATION, ROOM_ICON_MAP } from '@/constants/navigation';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { Card } from '@/components/ui/Card';
import { NavigationItem } from '@/components/layout/NavigationItem';

export interface NavigationSidebarProps {
  onNavigate?: () => void;
  mobile?: boolean;
}

export function NavigationSidebar({ onNavigate, mobile = false }: NavigationSidebarProps) {
  return (
    <aside className={mobile ? 'w-full' : 'hidden lg:block'} aria-label="بیٹھک کی بنیادی راہ داری">
      <Card variant="elevated" className="relative overflow-hidden p-md">
        <DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-5 -top-5 h-24 w-24 opacity-40" />
        <nav className="relative" aria-label="بنیادی راستے">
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
      </Card>
    </aside>
  );
}
