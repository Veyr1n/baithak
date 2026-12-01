import { GOSSIP_ROOMS } from '@/constants/room-config';
import { isLocationValue } from '@/constants/locations';
import { isFeedClassification } from '@/utils/feedFilters';
import type { Post, User } from '@/types';
import { normalizeSearchText, searchWords } from '@/utils/normalizeSearchText';

export type SearchSort = 'relevance' | 'latest' | 'trending';

export interface SearchFilters {
  query: string;
  roomId: string;
  classification: string;
  province: string;
  sort: SearchSort;
  lockedOnly: boolean;
}

export interface SearchResult {
  post: Post;
  score: number;
}

const validSorts = new Set<SearchSort>(['relevance', 'latest', 'trending']);

export function isSearchSort(value: string | null): value is SearchSort {
  return validSorts.has(value as SearchSort);
}

export function searchFiltersFromParams(params: URLSearchParams): SearchFilters {
  const room = params.get('room');
  const classification = params.get('type');
  const province = params.get('province');
  return {
    query: (params.get('q') ?? '').slice(0, 200),
    roomId: room === 'all' || GOSSIP_ROOMS.some((candidate) => candidate.id === room) ? room ?? 'all' : 'all',
    classification: isFeedClassification(classification) ? classification : 'all',
    province: isLocationValue(province) ? province : 'all',
    sort: isSearchSort(params.get('sort')) ? params.get('sort') as SearchSort : 'relevance',
    lockedOnly: params.get('locked') === 'true',
  };
}

export function searchFiltersToParams(filters: SearchFilters) {
  const params = new URLSearchParams();
  const query = filters.query.trim().slice(0, 200);
  if (query) params.set('q', query);
  if (filters.roomId !== 'all') params.set('room', filters.roomId);
  if (filters.classification !== 'all') params.set('type', filters.classification);
  if (filters.province !== 'all') params.set('province', filters.province);
  if (filters.sort !== 'relevance') params.set('sort', filters.sort);
  if (filters.lockedOnly) params.set('locked', 'true');
  return params;
}

function roomForPost(post: Post) {
  return GOSSIP_ROOMS.find((room) => room.id === post.roomId);
}

function scoreResult(post: Post, query: string, author?: User, isAccessible: (post: Post) => boolean = (candidate) => !candidate.isLocked) {
  const normalizedQuery = normalizeSearchText(query);
  const words = searchWords(query);
  const room = roomForPost(post);
  const subcategory = room?.subcategories.find((item) => item.id === post.subcategoryId)?.label ?? '';
  const title = normalizeSearchText(post.title);
  const excerpt = normalizeSearchText(post.excerpt ?? '');
  const content = !post.isLocked || isAccessible(post) ? normalizeSearchText(post.content) : '';
  const roomText = normalizeSearchText(room?.title ?? '');
  const subcategoryText = normalizeSearchText(subcategory);
  const authorText = post.anonymous ? '' : normalizeSearchText(author?.displayName ?? '');
  const tags = normalizeSearchText((post.tags ?? []).join(' '));
  const location = normalizeSearchText(`${post.city} ${post.province}`);
  let score = 0;

  if (title === normalizedQuery) score += 1000;
  else if (title.includes(normalizedQuery)) score += 700;
  score += words.filter((word) => title.includes(word)).length * 100;
  if (roomText.includes(normalizedQuery) || subcategoryText.includes(normalizedQuery)) score += 90;
  if (excerpt.includes(normalizedQuery)) score += 70;
  if (content.includes(normalizedQuery)) score += 30;
  if (authorText.includes(normalizedQuery)) score += 40;
  if (tags.includes(normalizedQuery) || location.includes(normalizedQuery)) score += 20;
  return score;
}

export function searchPosts(posts: Post[], filters: SearchFilters, usersById: ReadonlyMap<string, User>, getPopularity: (post: Post) => number, isAccessible: (post: Post) => boolean = (candidate) => !candidate.isLocked) {
  const query = normalizeSearchText(filters.query);
  const queryWords = searchWords(filters.query);
  const results: SearchResult[] = [];

  for (const post of posts) {
    if (filters.roomId !== 'all' && post.roomId !== filters.roomId) continue;
    if (filters.classification !== 'all' && post.classification !== filters.classification) continue;
    if (filters.province !== 'all' && post.province !== filters.province) continue;
    if (filters.lockedOnly && !post.isLocked) continue;
    if (!query) {
      results.push({ post, score: 0 });
      continue;
    }

    const room = roomForPost(post);
    const author = post.anonymous ? undefined : usersById.get(post.authorId);
    const searchable = [
      post.title,
      post.excerpt,
      !post.isLocked || isAccessible(post) ? post.content : '',
      room?.title,
      room?.subcategories.find((item) => item.id === post.subcategoryId)?.label,
      author?.displayName,
      ...(post.tags ?? []),
      post.city,
      post.province,
    ].filter(Boolean).join(' ');
    const normalizedSearchable = normalizeSearchText(searchable);
    const matches = normalizedSearchable.includes(query) || queryWords.every((word) => normalizedSearchable.includes(word));
    if (matches) results.push({ post, score: scoreResult(post, filters.query, author, isAccessible) });
  }

  return results.sort((first, second) => {
    if (filters.sort === 'relevance' && second.score !== first.score) return second.score - first.score;
    if (filters.sort === 'trending') {
      const popularityDifference = getPopularity(second.post) - getPopularity(first.post);
      if (popularityDifference !== 0) return popularityDifference;
    }
    const dateDifference = new Date(second.post.createdAt).getTime() - new Date(first.post.createdAt).getTime();
    if (!Number.isNaN(dateDifference) && dateDifference !== 0) return dateDifference;
    return first.post.id.localeCompare(second.post.id);
  });
}

export function suggestionMatches(posts: Post[], query: string, usersById: ReadonlyMap<string, User>, isAccessible: (post: Post) => boolean = (candidate) => !candidate.isLocked) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];
  const suggestions = new Map<string, string>();
  posts.forEach((post) => {
    const room = roomForPost(post);
    const subcategory = room?.subcategories.find((item) => item.id === post.subcategoryId)?.label;
    [post.title, room?.title, subcategory].filter(Boolean).forEach((value) => {
      const text = String(value);
      if (normalizeSearchText(text).includes(normalizedQuery) && !suggestions.has(text)) suggestions.set(text, text);
    });
    if ((!post.isLocked || isAccessible(post)) && !post.anonymous) {
      const author = usersById.get(post.authorId)?.displayName;
      if (author && normalizeSearchText(author).includes(normalizedQuery)) suggestions.set(author, author);
    }
  });
  return [...suggestions.values()].slice(0, 6);
}
