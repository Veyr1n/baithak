import { Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { seedUsers } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { addSearchHistory, clearSearchHistory, readSearchHistory, removeSearchHistory } from '@/services/search-history.service';
import { searchFiltersFromParams, searchFiltersToParams, searchPosts, suggestionMatches } from '@/services/search.service';
import { getPopularityScore } from '@/utils/feedFilters';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { SearchSuggestions } from '@/components/search/SearchSuggestions';
import { SearchToolbar } from '@/components/search/SearchToolbar';

const POPULAR_TOPICS = ['چائے', 'شادی کے قصے', 'دفتر کی باتیں', 'محلے کی خبریں', 'خاندانی گروپ', 'کرکٹ'];
const PAGE_SIZE = 8;

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => searchFiltersFromParams(params), [params]);
  const { availablePosts, currentUserId, getDisplayedCommentCount, getDisplayedVoteScore, getUserById, isHidden, isUnlocked } = useBaithak();
  const { showToast } = useToast();
  const [input, setInput] = useState(filters.query);
  const [history, setHistory] = useState(() => readSearchHistory(currentUserId));
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const suggestionRef = useRef<HTMLFormElement>(null);
  const visiblePosts = useMemo(() => availablePosts.filter((post) => !isHidden(post.id)), [availablePosts, isHidden]);
  const usersById = useMemo(() => new Map(seedUsers.map((user) => [user.id, getUserById(user.id) ?? user])), [getUserById]);
  const popularScore = useCallback((post: (typeof availablePosts)[number]) => getPopularityScore(post, getDisplayedVoteScore(post), getDisplayedCommentCount(post)), [getDisplayedCommentCount, getDisplayedVoteScore]);
  const results = useMemo(() => searchPosts(visiblePosts, filters, usersById, popularScore, (post) => isUnlocked(post.id)), [filters, isUnlocked, popularScore, usersById, visiblePosts]);
  const baseResults = useMemo(() => searchPosts(visiblePosts, { ...filters, roomId: 'all', classification: 'all', province: 'all', lockedOnly: false }, usersById, popularScore, (post) => isUnlocked(post.id)), [filters, isUnlocked, popularScore, usersById, visiblePosts]);
  const suggestions = useMemo(() => suggestionMatches(visiblePosts, input, usersById, (post) => isUnlocked(post.id)), [input, isUnlocked, usersById, visiblePosts]);
  const historySuggestions = history.filter((item) => !suggestions.includes(item));
  const combinedSuggestions = [...suggestions, ...historySuggestions].slice(0, 6);
  const paginatedPosts = results.slice(0, visibleCount).map((result) => result.post);

  useEffect(() => setInput(filters.query), [filters.query]);
  useEffect(() => {
    if (!filters.query.trim()) return;
    const persisted = addSearchHistory(currentUserId, filters.query);
    setHistory(readSearchHistory(currentUserId));
    if (!persisted) showToast({ title: 'پچھلی تلاش مستقل محفوظ نہیں ہو سکی۔', variant: 'warning' });
  }, [currentUserId, filters.query, showToast]);
  useEffect(() => setVisibleCount(PAGE_SIZE), [filters.classification, filters.lockedOnly, filters.province, filters.query, filters.roomId, filters.sort]);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!suggestionRef.current?.contains(event.target as Node)) setSuggestionsOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  const updateParams = (updates: Partial<typeof filters>) => setParams(searchFiltersToParams({ ...filters, ...updates }));
  const submitSearch = (value = input) => {
    const query = value.trim().slice(0, 200);
    if (!query) {
      if (filters.query) setParams(searchFiltersToParams({ ...filters, query: '' }));
      return;
    }
    setParams(searchFiltersToParams({ ...filters, query }));
    addSearchHistory(currentUserId, query);
    setHistory(readSearchHistory(currentUserId));
    setSuggestionsOpen(false);
    setActiveSuggestion(-1);
  };
  const resetFilters = () => setParams(searchFiltersToParams({ ...filters, roomId: 'all', classification: 'all', province: 'all', sort: 'relevance', lockedOnly: false }));
  const clearQuery = () => {
    setInput('');
    setParams(searchFiltersToParams({ ...filters, query: '' }));
    setSuggestionsOpen(false);
  };
  const landing = !filters.query.trim();

  return (
    <div className="space-y-xl">
      <Card variant="highlighted" className="relative overflow-visible p-xl sm:p-2xl">
        <DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-5 -top-5 h-28 w-28 opacity-35" />
        <div className="relative">
          <div className="flex items-start gap-lg"><Avatar src="/avatars/silent-detective.svg" character="خاموش جاسوس" alt="تلاش کا جاسوس" size="xl" /><div><h1 className="font-urdu text-display-small font-bold text-primary">کس کی بات ڈھونڈ رہے ہیں؟</h1><p className="mt-sm font-urdu text-title-large font-semibold text-action-brand">بیٹھک میں ہر بات کا کوئی نہ کوئی سرا مل ہی جاتا ہے۔</p></div></div>
          <form className="relative mt-xl" role="search" ref={suggestionRef} onSubmit={(event) => { event.preventDefault(); if (activeSuggestion >= 0) submitSearch(combinedSuggestions[activeSuggestion]); else submitSearch(); }}>
            <Input aria-label="کوئی لفظ یا موضوع لکھیں..." placeholder="کوئی لفظ یا موضوع لکھیں..." value={input} maxLength={200} onChange={(event) => { setInput(event.target.value); setSuggestionsOpen(true); setActiveSuggestion(-1); }} onFocus={() => setSuggestionsOpen(true)} onKeyDown={(event) => { if (event.key === 'Escape') { setSuggestionsOpen(false); return; } if (event.key === 'ArrowDown' && combinedSuggestions.length) { event.preventDefault(); setActiveSuggestion((index) => (index + 1) % combinedSuggestions.length); } if (event.key === 'ArrowUp' && combinedSuggestions.length) { event.preventDefault(); setActiveSuggestion((index) => (index - 1 + combinedSuggestions.length) % combinedSuggestions.length); } }} startIcon={<Search className="h-5 w-5" />} endIcon={input ? <Button type="button" variant="ghost" size="small" aria-label="تلاش صاف کریں" onClick={clearQuery}><X aria-hidden="true" className="h-4 w-4" /></Button> : undefined} endIconInteractive={Boolean(input)} />
            {suggestionsOpen && <SearchSuggestions items={suggestions} history={historySuggestions} activeIndex={activeSuggestion} onChoose={submitSearch} onRemoveHistory={(value) => { removeSearchHistory(currentUserId, value); setHistory(readSearchHistory(currentUserId)); }} onClearHistory={() => { clearSearchHistory(currentUserId); setHistory([]); }} />}
          </form>
        </div>
      </Card>
      {landing ? <SearchLanding history={history} onChoose={submitSearch} /> : <><SearchToolbar filters={filters} resultCount={results.length} onUpdate={updateParams} onReset={resetFilters} /><div className="flex items-center justify-between gap-md"><h2 className="font-urdu text-heading-2 font-semibold text-primary">{results.length} باتیں ملیں</h2><span className="font-naskh text-body-small text-subtle">تلاش: {filters.query}</span></div><GossipFeed posts={paginatedPosts} allPostsCount={baseResults.length} users={seedUsers} filters={{ sort: filters.sort === 'trending' ? 'trending' : 'latest', classification: filters.classification as 'all' | 'shugh' | 'afwah' | 'pakki-khabar' | 'jhoot-nikli', location: filters.province, lockedOnly: filters.lockedOnly }} onResetFilters={resetFilters} onResetLocation={resetFilters} emptyRoomState={{ heading: 'جس بات کی تلاش تھی، وہ نہیں ملی۔', description: 'کوئی دوسرا لفظ لکھ کر دیکھیں۔' }} emptyFilteredState={{ heading: 'ان فلٹرز کے ساتھ کوئی بات نہیں ملی۔', description: 'اپنی تلاش برقرار رکھتے ہوئے فلٹر ختم کریں۔', action: <Button variant="outline" onClick={resetFilters}>فلٹر ختم کریں</Button> }} sectionTitle="تلاش کے نتائج" />{visibleCount < results.length && <div className="flex justify-center"><Button variant="outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>مزید نتائج دیکھیں</Button></div>}</>}
    </div>
  );
}

function SearchLanding({ history, onChoose }: { history: string[]; onChoose: (value: string) => void }) {
  return <div className="grid gap-xl lg:grid-cols-2"><Card variant="elevated" className="p-xl"><h2 className="font-urdu text-heading-2 font-semibold text-primary">پچھلی تلاش</h2>{history.length === 0 ? <p className="mt-lg font-naskh text-body-small text-subtle">ابھی تک کچھ تلاش نہیں کیا گیا۔</p> : <div className="mt-lg flex flex-wrap gap-sm">{history.map((item) => <Button key={item} variant="outline" size="small" onClick={() => onChoose(item)}>{item}</Button>)}</div>}</Card><Card variant="elevated" className="p-xl"><h2 className="font-urdu text-heading-2 font-semibold text-primary">آج کل کیا ڈھونڈا جا رہا ہے؟</h2><div className="mt-lg flex flex-wrap gap-sm">{POPULAR_TOPICS.map((topic) => <Button key={topic} variant="secondary" size="small" onClick={() => onChoose(topic)}>{topic}</Button>)}</div><p className="mt-lg font-naskh text-caption text-subtle">یہ موضوعات صرف بیٹھک کی مقامی demonstration تجاویز ہیں، حقیقی اعداد و شمار نہیں۔</p></Card></div>;
}
