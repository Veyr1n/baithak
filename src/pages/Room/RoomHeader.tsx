import { Flame, MessageCircleMore, Plus, UsersRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Room } from '@/types';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export interface RoomStats {
  postCount: number;
  participantCount: number;
  trendingCount: number;
}

export function RoomHeader({ room, stats, createUrl }: { room: Room; stats: RoomStats; createUrl: string }) {
  const navigate = useNavigate();
  return (
    <Card variant="highlighted" className="relative overflow-hidden bg-[linear-gradient(135deg,var(--surface),var(--background-muted))]">
      <div className="absolute inset-y-0 start-0 hidden w-1/3 bg-brand-mustard/10 sm:block" aria-hidden="true" />
      <CardContent className="relative flex flex-col gap-xl sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-sm">
            <span className="rounded-full bg-action-secondary px-md py-xs font-naskh text-caption font-semibold text-on-secondary">بیٹھک کا کمرہ</span>
            <span className="font-naskh text-caption text-subtle"><span dir="ltr">{stats.postCount}</span> باتیں</span>
          </div>
          <h1 className="mt-md font-urdu text-display-small font-bold text-primary">{room.title}</h1>
          <p className="mt-sm font-urdu text-title-large font-semibold text-action-brand">{room.tagline}</p>
          <p className="mt-sm max-w-2xl font-naskh text-body leading-loose text-secondary">{room.description}</p>
          <Button onClick={() => navigate(createUrl)} className="mt-lg" startIcon={<Plus aria-hidden="true" className="h-4 w-4" />}>کچھ سنانا ہے؟</Button>
        </div>
        <div className="flex shrink-0 items-center justify-center self-end rounded-2xl border border-border bg-surface/80 p-md shadow-sm sm:self-center sm:p-lg">
          <img src={room.illustrationReference} alt="" aria-hidden="true" className="h-28 w-40 object-contain sm:h-36 sm:w-52" />
        </div>
      </CardContent>
      <div className="relative grid grid-cols-3 border-t border-border bg-surface/70 px-xl py-md" aria-label="کمرے کے اعداد و شمار">
        <div className="flex items-center justify-center gap-sm border-e border-border font-naskh text-body-small text-secondary"><MessageCircleMore aria-hidden="true" className="hidden h-4 w-4 text-action-brand sm:block" /><span><span dir="ltr" className="font-semibold">{stats.postCount}</span> باتیں</span></div>
        <div className="flex items-center justify-center gap-sm border-e border-border font-naskh text-body-small text-secondary"><UsersRound aria-hidden="true" className="hidden h-4 w-4 text-action-brand sm:block" /><span><span dir="ltr" className="font-semibold">{stats.participantCount}</span> گپ باز</span></div>
        <div className="flex items-center justify-center gap-sm font-naskh text-body-small text-secondary"><Flame aria-hidden="true" className="hidden h-4 w-4 text-action-brand sm:block" /><span><span dir="ltr" className="font-semibold">{stats.trendingCount}</span> گرم</span></div>
      </div>
    </Card>
  );
}
