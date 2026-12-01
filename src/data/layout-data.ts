import leaderboardJson from '@/data/leaderboard.json';
import layoutUserJson from '@/data/layout-user.json';
import trendingTopicsJson from '@/data/trending-topics.json';
import type { LeaderboardEntry, LayoutUser, TrendingTopic } from '@/types';

export const LAYOUT_USER = layoutUserJson as LayoutUser;
export const TRENDING_TOPICS = trendingTopicsJson as TrendingTopic[];
export const LEADERBOARD_ENTRIES = leaderboardJson as LeaderboardEntry[];
