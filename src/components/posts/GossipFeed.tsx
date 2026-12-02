import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import type { Post, User } from '@/types';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { PostPreviewCard } from '@/components/posts/PostPreviewCard';
import type { FeedFilterState } from '@/utils/feedFilters';

export interface GossipFeedProps {
  posts: Post[];
  allPostsCount: number;
  users: User[];
  filters: FeedFilterState;
  error?: string;
  onResetFilters: () => void;
  onResetLocation: () => void;
  onRetry?: () => void;
  savedAtByPostId?: ReadonlyMap<string, string>;
  sectionTitle?: string;
  emptyRoomState?: { heading: string; description: string; action?: ReactNode };
  emptyFilteredState?: { heading: string; description: string; action?: ReactNode };
}

export function GossipFeed({ posts, allPostsCount, users, filters, error, onResetFilters, onResetLocation, onRetry, emptyRoomState, emptyFilteredState, savedAtByPostId, sectionTitle = 'بیٹھک کی تازہ باتیں' }: GossipFeedProps) {
  const navigate = useNavigate();
  const usersById = useMemo(() => new Map(users.map((user) => [user.id, user])), [users]);

  if (error) {
    return <InlineAlert variant="error" title="چائے میں کچھ گڑبڑ ہے."><div className="flex flex-wrap items-center gap-md"><span>{error}</span><Button size="small" variant="outline" onClick={onRetry}>دوبارہ کوشش کریں</Button></div></InlineAlert>;
  }

  if (allPostsCount === 0) {
    if (emptyRoomState) {
      return <EmptyState {...emptyRoomState} />;
    }
    return <EmptyState heading="لگتا ہے آج سب خاموش ہیں۔" description="چائے حاضر ہے، پہلی بات آپ ہی سنائیں!" action={<Button onClick={() => navigate(APP_PATHS.create)}>کچھ سنانا ہے؟</Button>} />;
  }

  if (posts.length === 0) {
    if (emptyFilteredState) {
      return <EmptyState {...emptyFilteredState} />;
    }
    if (filters.location !== 'all') {
      return <EmptyState heading="اس علاقے سے ابھی کوئی خبر نہیں آئی۔" description="پورے پاکستان کی بیٹھک میں شاید کوئی نئی بات مل جائے۔" action={<Button onClick={onResetLocation}>پورے پاکستان کی باتیں دیکھیں</Button>} />;
    }
    return <EmptyState heading="لگتا ہے یہاں کوئی بات نہیں ہوئی۔" description="کوئی دوسرا فلٹر منتخب کریں یا تمام باتیں دیکھیں۔" action={<Button variant="outline" onClick={onResetFilters}>تمام باتیں دیکھیں</Button>} />;
  }

  return (
    <section aria-label="بیٹھک کی گپ شپ" aria-live="polite">
      <div className="mb-lg flex items-center justify-between gap-md">
        <h2 className="font-urdu text-[28px] font-bold leading-[1.6] text-primary sm:text-[32px]">{sectionTitle}</h2>
        <span className="font-naskh text-body-small text-subtle"><span dir="ltr">{posts.length}</span> دکھائی جا رہی ہیں</span>
      </div>
      <div className="space-y-lg">{posts.map((post) => <PostPreviewCard key={post.id} post={post} author={usersById.get(post.authorId)} savedAt={savedAtByPostId?.get(post.id)} />)}</div>
    </section>
  );
}
