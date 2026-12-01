import { useEffect, useMemo, useState } from 'react';

import { seedUsers } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import { Button } from '@/components/ui/Button';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { CreatePostEntry } from '@/pages/Home/CreatePostEntry';
import { FeedToolbar } from '@/pages/Home/FeedToolbar';
import { HomeWelcome } from '@/pages/Home/HomeWelcome';
import { useFeedFilters } from '@/hooks/useFeedFilters';
import { filterAndSortPosts } from '@/utils/feedFilters';

const PAGE_SIZE = 8;

export default function HomePage() {
  const { availablePosts: allPosts, getDisplayedVoteScore, isHidden, persistenceAvailable } = useBaithak();
  const { filters, updateFilters, resetFilters, resetLocation } = useFeedFilters();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const availablePosts = useMemo(
    () => allPosts.filter((post) => !isHidden(post.id)),
    [allPosts, isHidden],
  );

  const filteredPosts = useMemo(() => {
    return filterAndSortPosts(availablePosts, filters, getDisplayedVoteScore);
  }, [availablePosts, filters, getDisplayedVoteScore]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filters.sort, filters.classification, filters.location, filters.lockedOnly]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMorePosts = visibleCount < filteredPosts.length;
  return (
    <div className="space-y-xl">
      <HomeWelcome />
      <CreatePostEntry />
      {!persistenceAvailable && <InlineAlert variant="warning" title="باتیں عارضی طور پر محفوظ ہوں گی۔">اس براؤزر کی Local Storage دستیاب نہیں، اس لیے تازہ interactions صرف اس session تک رہیں گے۔</InlineAlert>}
      <FeedToolbar filters={filters} resultCount={filteredPosts.length} onUpdate={updateFilters} onReset={resetFilters} />
      <GossipFeed posts={visiblePosts} allPostsCount={availablePosts.length} users={seedUsers} filters={filters} onResetFilters={resetFilters} onResetLocation={resetLocation} />
      {hasMorePosts && (
        <div className="flex justify-center"><Button variant="outline" onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}>مزید باتیں سنیں</Button></div>
      )}
      {!hasMorePosts && filteredPosts.length > PAGE_SIZE && <p className="text-center font-naskh text-body-small text-subtle">آج کی ساری باتیں سن لیں، اب چائے پی لیں!</p>}
    </div>
  );
}
