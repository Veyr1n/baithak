import { GOSSIP_ROOMS } from '@/constants/room-config';
import type { Post } from '@/types';
import { getPopularityScore } from '@/utils/feedFilters';

export type TrendingPeriod = 'today' | 'week' | 'month' | 'all';

export interface TrendingFilters {
  period: TrendingPeriod;
  roomId: string;
}

const validPeriods = new Set<TrendingPeriod>(['today', 'week', 'month', 'all']);

export function trendingFiltersFromParams(params: URLSearchParams): TrendingFilters {
  const period = params.get('period');
  const room = params.get('room');
  return {
    period: validPeriods.has(period as TrendingPeriod) ? period as TrendingPeriod : 'all',
    roomId: room === 'all' || GOSSIP_ROOMS.some((candidate) => candidate.id === room) ? room ?? 'all' : 'all',
  };
}

export function trendingFiltersToParams(filters: TrendingFilters) {
  const params = new URLSearchParams();
  if (filters.period !== 'all') params.set('period', filters.period);
  if (filters.roomId !== 'all') params.set('room', filters.roomId);
  return params;
}

function startOfToday(now: Date) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
}

export function isPostInTrendingWindow(post: Post, period: TrendingPeriod, now = new Date()) {
  if (period === 'all') return true;
  const timestamp = new Date(post.createdAt).getTime();
  if (Number.isNaN(timestamp)) return false;
  const today = startOfToday(now);
  if (period === 'today') return timestamp >= today;
  const days = period === 'week' ? 7 : 30;
  return timestamp >= now.getTime() - days * 24 * 60 * 60 * 1000;
}

export function rankTrendingPosts(posts: Post[], filters: TrendingFilters, getDisplayedVoteScore: (post: Post) => number, getDisplayedCommentCount: (post: Post) => number, now = new Date()) {
  return posts
    .filter((post) => (filters.roomId === 'all' || post.roomId === filters.roomId) && isPostInTrendingWindow(post, filters.period, now))
    .sort((first, second) => {
      const firstScore = getPopularityScore(first, getDisplayedVoteScore(first), getDisplayedCommentCount(first));
      const secondScore = getPopularityScore(second, getDisplayedVoteScore(second), getDisplayedCommentCount(second));
      if (secondScore !== firstScore) return secondScore - firstScore;
      const dateDifference = new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
      if (!Number.isNaN(dateDifference) && dateDifference !== 0) return dateDifference;
      return first.id.localeCompare(second.id);
    });
}
