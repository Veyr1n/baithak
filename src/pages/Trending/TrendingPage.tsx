import { Flame } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { GOSSIP_ROOMS } from '@/constants/room-config';
import { useBaithak } from '@/hooks/useBaithak';
import { rankTrendingPosts, trendingFiltersFromParams, trendingFiltersToParams, type TrendingPeriod } from '@/services/trending.service';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select } from '@/components/ui/Select';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { Avatar } from '@/components/ui/Avatar';

const PAGE_SIZE = 8;
const PERIODS: Array<{ value: TrendingPeriod; label: string }> = [
  { value: 'today', label: 'آج کی' },
  { value: 'week', label: 'اس ہفتے کی' },
  { value: 'month', label: 'اس مہینے کی' },
  { value: 'all', label: 'ہر وقت کی' },
];

export default function TrendingPage() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => trendingFiltersFromParams(params), [params]);
  const { availablePosts, getDisplayedCommentCount, getDisplayedVoteScore, isHidden } = useBaithak();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visiblePosts = useMemo(() => availablePosts.filter((post) => !isHidden(post.id)), [availablePosts, isHidden]);
  const rankedPosts = useMemo(() => rankTrendingPosts(visiblePosts, filters, getDisplayedVoteScore, getDisplayedCommentCount), [filters, getDisplayedCommentCount, getDisplayedVoteScore, visiblePosts]);

  useEffect(() => setVisibleCount(PAGE_SIZE), [filters.period, filters.roomId]);

  const updateFilters = (updates: Partial<typeof filters>) => setParams(trendingFiltersToParams({ ...filters, ...updates }));
  const visibleResults = rankedPosts.slice(0, visibleCount);
  const topPost = rankedPosts[0];

  return (
    <div className="space-y-xl">
      <Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><DecorativePattern variant="chai-cup" className="pointer-events-none absolute -end-2 -top-3 h-32 w-36 opacity-40" /><div className="relative flex items-center gap-lg"><Avatar src="/patterns/chai-cup-placeholder.svg" alt="بھاپ اڑاتی چائے" size="xl" /><div><h1 className="font-urdu text-display-small font-bold text-primary">گرما گرم باتیں</h1><p className="mt-sm font-urdu text-title-large font-semibold text-action-brand">چائے سے بھی زیادہ گرم موضوعات!</p><p className="mt-sm font-naskh text-body-small text-secondary">یہ درجہ بندی مقامی ووٹ، تبصروں اور موجودہ بیٹھک کے ڈیٹا سے بنتی ہے۔</p></div></div></Card>
      <Card variant="elevated" className="p-lg"><div className="flex flex-wrap items-center gap-sm"><span className="flex items-center gap-xs font-naskh text-body-small font-semibold text-primary"><Flame aria-hidden="true" className="h-5 w-5 text-status-warning" />وقت</span>{PERIODS.map((period) => <FilterChip key={period.value} selected={filters.period === period.value} onClick={() => updateFilters({ period: period.value })}>{period.label}</FilterChip>)}</div><div className="mt-lg max-w-sm"><Select label="کمرہ" value={filters.roomId} onChange={(event) => updateFilters({ roomId: event.target.value })} options={[{ value: 'all', label: 'تمام کمرے' }, ...GOSSIP_ROOMS.map((room) => ({ value: room.id, label: room.title }))]} /></div></Card>
      {topPost && <Card variant="outlined" className="border-action-secondary bg-background-muted p-lg"><p className="font-naskh text-caption font-semibold text-status-warning">آج کی سب سے گرم بات</p><p className="mt-xs font-urdu text-title-large font-semibold text-primary">{topPost.title}</p><p className="mt-xs font-naskh text-body-small text-secondary">درجہ بندی مقبولیت کے موجودہ score سے اخذ کی گئی ہے، سچائی کا دعویٰ نہیں۔</p></Card>}
      <GossipFeed posts={visibleResults} allPostsCount={rankedPosts.length} users={[]} filters={{ sort: 'trending', classification: 'all', location: 'all', lockedOnly: false }} onResetFilters={() => updateFilters({ period: 'all', roomId: 'all' })} onResetLocation={() => updateFilters({ roomId: 'all' })} emptyRoomState={{ heading: 'اس مدت میں ابھی کوئی گرم بات نہیں۔', description: 'ہر وقت کی باتیں دیکھیں یا کوئی دوسرا کمرہ منتخب کریں۔', action: <Button variant="outline" onClick={() => updateFilters({ period: 'all' })}>ہر وقت کی باتیں دیکھیں</Button> }} emptyFilteredState={{ heading: 'اس کمرے میں ابھی کوئی گرم بات نہیں۔', description: 'کوئی دوسرا کمرہ یا مدت منتخب کریں۔' }} sectionTitle="مقبول باتوں کی فہرست" />
      {visibleCount < rankedPosts.length && <div className="flex justify-center"><Button variant="outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>مزید گرم باتیں دیکھیں</Button></div>}
    </div>
  );
}
