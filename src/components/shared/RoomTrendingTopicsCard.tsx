import { Flame, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { useBaithak } from '@/hooks/useBaithak';
import { rankTrendingPosts } from '@/services/trending.service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export function RoomTrendingTopicsCard({ roomId }: { roomId: string }) {
  const { availablePosts, getDisplayedCommentCount, getDisplayedVoteScore, isHidden } = useBaithak();
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === roomId);
  if (!room) {
    return null;
  }

  const roomPosts = availablePosts.filter((post) => post.roomId === roomId && !isHidden(post.id));
  const topics = rankTrendingPosts(roomPosts, { period: 'all', roomId }, getDisplayedVoteScore, getDisplayedCommentCount).slice(0, 5);

  return (
    <Card variant="elevated" as="section" className="overflow-hidden border border-[#b59779]/60">
      <CardHeader className="border-b border-[#3b1f0e] bg-[#4e2a14] px-lg py-md !text-[#fff8eb]">
        <div className="flex items-center gap-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0a83b]/40 bg-[#5c3319] text-[#ffd269]">
            <Flame aria-hidden="true" className="h-5 w-5" />
          </span>
          <CardTitle className="leading-relaxed !text-[#fff8eb]">اس کمرے کی گرما گرم باتیں</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-lg">
        <ol className="space-y-sm" aria-label={`${room.title} کی گرما گرم باتیں`}>
          {topics.map((post, index) => (
            <li key={post.id}>
              <Link to={APP_PATHS.post(post.id)} className="focus-ring flex items-start gap-sm rounded-md px-sm py-sm text-start hover:bg-muted">
                <span className="w-5 shrink-0 pt-0.5 text-center font-mono text-caption text-subtle" dir="ltr">{index + 1}</span>
                <span className="min-w-0 flex-1"><span className="block font-naskh text-body-small font-semibold leading-snug text-secondary">{post.title}</span><span className="mt-1 flex items-center gap-xs font-naskh text-caption text-subtle"><MessageCircle aria-hidden="true" className="h-3.5 w-3.5" /><span dir="ltr">{getDisplayedCommentCount(post)}</span> گفتگو</span></span>
              </Link>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
