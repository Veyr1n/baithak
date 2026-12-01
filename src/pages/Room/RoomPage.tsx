import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { seedUsers } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import { useRoomFilters } from '@/hooks/useRoomFilters';
import { filterAndSortPosts } from '@/utils/feedFilters';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { RoomBreadcrumb } from '@/pages/Room/RoomBreadcrumb';
import { RoomHeader } from '@/pages/Room/RoomHeader';
import { RoomSubcategoryFilter } from '@/pages/Room/RoomSubcategoryFilter';
import { FeedToolbar } from '@/pages/Home/FeedToolbar';
import PlaceholderPage from '@/components/shared/PlaceholderPage';

const PAGE_SIZE = 8;

export default function RoomPage() {
  const { roomId } = useParams<{ roomId: string }>();
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === roomId);

  if (!room) {
    return <PlaceholderPage title="یہ کمرہ نہیں ملا" description="براہِ کرم بیٹھک کے کسی موجودہ کمرے کا انتخاب کریں۔" />;
  }

  return <RoomContent room={room} />;
}

function RoomContent({ room }: { room: (typeof GOSSIP_ROOMS)[number] }) {
  const navigate = useNavigate();
  const { availablePosts, getDisplayedVoteScore, isHidden, markRoomVisited, persistenceAvailable } = useBaithak();
  const { filters, subcategory, updateFilters, updateSubcategory, resetFilters, resetLocation } = useRoomFilters(room);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  useEffect(() => { markRoomVisited(room.id); }, [markRoomVisited, room.id]);
  const roomPosts = useMemo(() => availablePosts.filter((post) => post.roomId === room.id && !isHidden(post.id)), [availablePosts, isHidden, room.id]);
  const filteredPosts = useMemo(() => {
    const postsInTopic = subcategory === 'all' ? roomPosts : roomPosts.filter((post) => post.subcategoryId === subcategory);
    return filterAndSortPosts(postsInTopic, filters, getDisplayedVoteScore);
  }, [filters, getDisplayedVoteScore, roomPosts, subcategory]);
  const stats = useMemo(() => ({
    postCount: roomPosts.length,
    participantCount: new Set(roomPosts.map((post) => post.authorId)).size,
    trendingCount: roomPosts.filter((post) => post.isTrending).length,
  }), [roomPosts]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters.classification, filters.location, filters.lockedOnly, filters.sort, subcategory]);

  const createUrl = `${APP_PATHS.create}?room=${encodeURIComponent(room.id)}${subcategory !== 'all' ? `&subcategory=${encodeURIComponent(subcategory)}` : ''}`;
  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMorePosts = visibleCount < filteredPosts.length;

  return (
    <div className="space-y-xl">
      <RoomBreadcrumb room={room} />
      <RoomHeader room={room} stats={stats} createUrl={createUrl} />
      {!persistenceAvailable && <InlineAlert variant="warning" title="باتیں عارضی طور پر محفوظ ہوں گی۔">اس براؤزر کی Local Storage دستیاب نہیں، اس لیے تازہ interactions صرف اس session تک رہیں گے۔</InlineAlert>}
      <RoomSubcategoryFilter room={room} value={subcategory} onChange={updateSubcategory} />
      <FeedToolbar filters={filters} resultCount={filteredPosts.length} onUpdate={updateFilters} onReset={resetFilters} />
      <GossipFeed
        posts={visiblePosts}
        allPostsCount={roomPosts.length}
        users={seedUsers}
        filters={filters}
        onResetFilters={resetFilters}
        onResetLocation={resetLocation}
        emptyRoomState={{ heading: 'لگتا ہے اس کمرے میں آج سب خاموش ہیں۔', description: 'چائے حاضر ہے، پہلی بات آپ ہی سنائیں!', action: <Button onClick={() => navigate(createUrl)}>کچھ سنانا ہے؟</Button> }}
        emptyFilteredState={{ heading: 'اس موضوع پر ابھی کوئی بات نہیں ہوئی۔', description: 'کوئی دوسرا موضوع منتخب کریں۔', action: <Button variant="outline" onClick={() => updateSubcategory('all')}>سب باتیں دیکھیں</Button> }}
      />
      {hasMorePosts && <div className="flex justify-center"><Button variant="outline" onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}>مزید باتیں سنیں</Button></div>}
      {!hasMorePosts && filteredPosts.length > PAGE_SIZE && <p className="text-center font-naskh text-body-small text-subtle">اس کمرے کی ساری باتیں سن لیں، اب چائے پی لیں!</p>}
    </div>
  );
}
