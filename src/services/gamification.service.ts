import { REPUTATION_CAPS, REPUTATION_POINTS } from '@/constants/reputation';
import type { Comment, EarnedAchievement, LeaderboardUser, PollVote, Post, SavedPost, User } from '@/types';

export interface ParticipationMetrics {
  eligiblePosts: number;
  comments: number;
  dailyCheckins: number;
  visitedRooms: number;
  pollParticipation: number;
  savedPosts: number;
  humorousPosts: number;
  milestones: number;
}

export function deriveParticipationMetrics(posts: Post[], comments: Comment[], savedPosts: SavedPost[], pollVotes: PollVote[], visitedRooms: string[], dailyClaims: string[], userId: string): ParticipationMetrics {
  const ownPosts = posts.filter((post) => post.authorId === userId && !post.anonymous);
  const eligiblePosts = Math.min(REPUTATION_CAPS.posts, ownPosts.filter((post) => post.classification !== 'afwah' && post.classification !== 'jhoot-nikli').length);
  const validComments = comments.filter((comment) => comment.authorId === userId && !comment.isDeleted);
  const commentsCount = Math.min(REPUTATION_CAPS.comments, validComments.length);
  const dailyCheckins = Math.min(REPUTATION_CAPS.dailyCheckins, new Set(dailyClaims.filter((claim) => claim.startsWith(`daily-checkin:${userId}:`))).size);
  const visited = Math.min(REPUTATION_CAPS.rooms, new Set(visitedRooms).size);
  const pollParticipation = Math.min(REPUTATION_CAPS.polls, new Set(pollVotes.filter((vote) => vote.userId === userId).map((vote) => vote.pollId)).size);
  const saved = new Set(savedPosts.filter((savedPost) => savedPost.userId === userId).map((savedPost) => savedPost.postId)).size;
  const humorousPosts = Math.min(3, ownPosts.filter((post) => post.classification === 'shugh').length);
  const milestones = Math.min(10, eligiblePosts + commentsCount + dailyCheckins + visited + pollParticipation + Math.min(5, saved));
  return { eligiblePosts, comments: commentsCount, dailyCheckins, visitedRooms: visited, pollParticipation, savedPosts: saved, humorousPosts, milestones };
}

export function reputationFromMetrics(metrics: ParticipationMetrics, earnedAchievements: number) {
  return metrics.eligiblePosts * REPUTATION_POINTS.eligiblePost
    + metrics.comments * REPUTATION_POINTS.comment
    + metrics.dailyCheckins * REPUTATION_POINTS.dailyCheckin
    + metrics.visitedRooms * REPUTATION_POINTS.visitedRoom
    + metrics.pollParticipation * REPUTATION_POINTS.pollParticipation
    + earnedAchievements * REPUTATION_POINTS.earnedAchievement;
}

const seedLeaderboardIds = ['user-choti-aapa', 'user-neela-tota', 'user-chai-wala', 'user-mohalla-khala', 'user-silent-detective'];
const seedLeaderboardScores = [128, 96, 84, 72, 61];

export function rankLeaderboard(users: User[], currentUserId: string, currentUserScore: number, currentUser: User, earnedAchievementsByUser = new Map<string, number>()) {
  const ranked = seedLeaderboardIds.map((userId, index): LeaderboardUser | null => {
    const user = users.find((candidate) => candidate.id === userId) ?? (userId === currentUserId ? currentUser : undefined);
    const score = userId === currentUserId ? currentUserScore : seedLeaderboardScores[index] + (earnedAchievementsByUser.get(userId) ?? 0) * REPUTATION_POINTS.earnedAchievement;
    if (userId === currentUserId && currentUserScore <= 0) return null;
    return user ? { userId, displayName: user.displayName, character: user.character, reputationPoints: score, rank: 0 } : null;
  }).filter((entry): entry is LeaderboardUser => Boolean(entry));
  if (currentUserScore > 0 && !ranked.some((entry) => entry.userId === currentUserId)) ranked.push({ userId: currentUserId, displayName: currentUser.displayName, character: currentUser.character, reputationPoints: currentUserScore, rank: 0 });
  return ranked.sort((first, second) => second.reputationPoints - first.reputationPoints || first.userId.localeCompare(second.userId)).map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export function achievementProgress(metrics: ParticipationMetrics, id: string) {
  const values: Record<string, number> = {
    'first-post': metrics.eligiblePosts,
    'first-comment': metrics.comments,
    'tea-lover': metrics.dailyCheckins,
    talkative: metrics.comments,
    'shugh-king': metrics.humorousPosts,
    'neighbourhood-detective': metrics.visitedRooms,
    'every-room-guest': metrics.visitedRooms,
    'opinion-giver': metrics.pollParticipation,
    'memory-keeper': metrics.savedPosts,
    'baithak-chief': metrics.milestones,
  };
  return values[id] ?? 0;
}

export function normalizeEarnedAchievements(value: unknown, userId: string): EarnedAchievement[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.map((candidate) => {
    if (!candidate || typeof candidate !== 'object') return null;
    const record = candidate as Partial<EarnedAchievement>;
    if (record.userId !== userId || typeof record.achievementId !== 'string' || seen.has(record.achievementId)) return null;
    seen.add(record.achievementId);
    return { id: typeof record.id === 'string' ? record.id : `achievement-${userId}-${record.achievementId}`, achievementId: record.achievementId, userId, earnedAt: typeof record.earnedAt === 'string' ? record.earnedAt : new Date().toISOString(), rewardClaimed: record.rewardClaimed !== false } satisfies EarnedAchievement;
  }).filter((achievement): achievement is EarnedAchievement => Boolean(achievement));
}
