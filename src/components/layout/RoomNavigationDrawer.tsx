import { Link } from 'react-router-dom';

import { APP_PATHS, MAIN_NAVIGATION, ROOM_ICON_MAP } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { Dialog } from '@/components/ui/Dialog';
import { NavigationItem } from '@/components/layout/NavigationItem';

export interface RoomNavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  showMainNavigation?: boolean;
}

export function RoomNavigationDrawer({ open, onClose, showMainNavigation = false }: RoomNavigationDrawerProps) {
  return (
    <Dialog open={open} onClose={onClose} title={showMainNavigation ? 'بیٹھک کی راہ' : 'کون سی بیٹھک میں جائیں؟'} description={showMainNavigation ? 'اپنی پسند کی جگہ منتخب کریں۔' : 'آٹھوں کمروں میں سے ایک چنیں۔'}>
      <div className="max-h-[65vh] overflow-y-auto">
        {showMainNavigation && (
          <div className="mb-lg space-y-xs">
            {MAIN_NAVIGATION.map((item) => <NavigationItem key={item.id} {...item} onNavigate={onClose} />)}
            <div className="my-md h-px bg-border" />
          </div>
        )}
        <div className="space-y-xs">
          {GOSSIP_ROOMS.map((room) => (
            <NavigationItem key={room.id} label={room.title} to={APP_PATHS.room(room.id)} icon={ROOM_ICON_MAP[room.id]} end onNavigate={onClose} />
          ))}
        </div>
        {showMainNavigation && <Link to={APP_PATHS.create} onClick={onClose} className="focus-ring mt-lg flex min-h-11 items-center justify-center rounded-md bg-action-primary px-lg py-sm font-naskh text-body-small font-semibold text-on-primary">کچھ سنانا ہے؟</Link>}
      </div>
    </Dialog>
  );
}
