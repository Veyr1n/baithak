import { useLocation } from 'react-router-dom';

import { LeaderboardPreview } from '@/components/shared/LeaderboardPreview';
import { RoomTrendingTopicsCard } from '@/components/shared/RoomTrendingTopicsCard';
import { TrendingTopicsCard } from '@/components/shared/TrendingTopicsCard';

export function SupportingSidebar() {
  const location = useLocation();
  const roomId = location.pathname.match(/^\/rooms\/([^/]+)/)?.[1];

  return (
    <aside className="hidden min-w-0 space-y-xl xl:block" aria-label="بیٹھک کی معاون معلومات">
      {roomId ? <RoomTrendingTopicsCard roomId={roomId} /> : <TrendingTopicsCard />}
      <LeaderboardPreview />
    </aside>
  );
}
