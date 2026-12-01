import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

import { seedUsers } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import { getPopularityScore } from '@/utils/feedFilters';
import { savedFiltersFromSearchParams, savedFiltersToSearchParams } from '@/utils/savedPostFilters';
import { Button } from '@/components/ui/Button';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { SavedPageHeader } from '@/pages/Saved/SavedPageHeader';
import { SavedToolbar } from '@/pages/Saved/SavedToolbar';

const PAGE_SIZE = 8;

export default function SavedPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => savedFiltersFromSearchParams(searchParams), [searchParams]);
  const { availablePosts, getDisplayedVoteScore, isHidden, savedPosts } = useBaithak();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const postsById = useMemo(() => new Map(availablePosts.map((post) => [post.id, post])), [availablePosts]);
  const visibleSavedRecords = useMemo(() => savedPosts.filter((savedPost) => postsById.has(savedPost.postId) && !isHidden(savedPost.postId)), [isHidden, postsById, savedPosts]);
  const matchingRecords = useMemo(() => visibleSavedRecords.filter((savedPost) => {
    const post = postsById.get(savedPost.postId);
    if (!post) return false;
    return (filters.classification === 'all' || post.classification === filters.classification) && (filters.roomId === 'all' || post.roomId === filters.roomId) && (!filters.lockedOnly || post.isLocked);
  }), [filters.classification, filters.lockedOnly, filters.roomId, postsById, visibleSavedRecords]);
  const sortedRecords = useMemo(() => [...matchingRecords].sort((first, second) => {
    const firstPost = postsById.get(first.postId)!;
    const secondPost = postsById.get(second.postId)!;
    if (filters.sort === 'recently-saved') return second.savedAt.localeCompare(first.savedAt);
    if (filters.sort === 'earliest-saved') return first.savedAt.localeCompare(second.savedAt);
    if (filters.sort === 'latest') return new Date(secondPost.createdAt).getTime() - new Date(firstPost.createdAt).getTime();
    return getPopularityScore(secondPost, getDisplayedVoteScore(secondPost)) - getPopularityScore(firstPost, getDisplayedVoteScore(firstPost));
  }), [filters.sort, getDisplayedVoteScore, matchingRecords, postsById]);
  const visibleRecords = sortedRecords.slice(0, visibleCount);
  const visiblePosts = visibleRecords.flatMap((record) => { const post = postsById.get(record.postId); return post ? [post] : []; });
  const savedAtByPostId = new Map(visibleRecords.map((record) => [record.postId, record.savedAt]));

  useEffect(() => { setVisibleCount(PAGE_SIZE); }, [filters.classification, filters.lockedOnly, filters.roomId, filters.sort]);

  const updateFilters = (updates: Partial<typeof filters>) => setSearchParams(savedFiltersToSearchParams({ ...filters, ...updates }));
  const resetFilters = () => setSearchParams(savedFiltersToSearchParams({ classification: 'all', roomId: 'all', sort: 'recently-saved', lockedOnly: false }));
  const emptyCollectionAction = <Button onClick={() => navigate('/')}>صحن میں واپس جائیں</Button>;
  const filteredEmptyAction = <Button variant="outline" onClick={resetFilters}>تمام باتیں دیکھیں</Button>;

  return (
    <div className="space-y-xl">
      <SavedPageHeader count={visibleSavedRecords.length} />
      <SavedToolbar filters={filters} resultCount={matchingRecords.length} onUpdate={updateFilters} onReset={resetFilters} />
      <GossipFeed posts={visiblePosts} allPostsCount={visibleSavedRecords.length} users={seedUsers} filters={{ sort: filters.sort === 'popular' ? 'trending' : 'latest', classification: filters.classification, location: 'all', lockedOnly: filters.lockedOnly }} onResetFilters={resetFilters} onResetLocation={resetFilters} emptyRoomState={{ heading: 'ابھی تک کوئی بات دل کو نہیں لگی؟', description: 'دلچسپ باتیں محفوظ کریں اور جب چاہیں دوبارہ پڑھیں۔', action: emptyCollectionAction }} emptyFilteredState={{ heading: 'اس قسم کی کوئی بات محفوظ نہیں۔', description: 'کوئی دوسرا فلٹر منتخب کریں یا تمام محفوظ شدہ باتیں دیکھیں۔', action: filteredEmptyAction }} savedAtByPostId={savedAtByPostId} sectionTitle="سنبھال کر رکھی ہوئی باتیں" />
      {visibleCount < sortedRecords.length && <div className="flex justify-center"><Button variant="outline" onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}>مزید محفوظ شدہ باتیں دیکھیں</Button></div>}
      {visibleRecords.length > 0 && visibleCount >= sortedRecords.length && sortedRecords.length > PAGE_SIZE && <p className="text-center font-naskh text-body-small text-subtle">محفوظ شدہ ساری باتیں دیکھ لیں، اب چائے پی لیں!</p>}
    </div>
  );
}
