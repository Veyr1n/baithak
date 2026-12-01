import { isReactionId } from '@/constants/reactions';
import type { Comment, CommentInteraction, LocalCommentReport, LocalPostReport, PostInteraction, ReportReason, SavedPost, VoteValue } from '@/types';
import { createEmptyPostInteraction } from '@/utils/postInteractions';

const validVotes = new Set<VoteValue>([-1, 0, 1]);
const validReportReasons = new Set<ReportReason>([
  'misinformation',
  'inappropriate-language',
  'privacy-violation',
  'harassment',
  'irrelevant',
  'other',
]);

function nullableTimestamp(value: unknown) {
  return typeof value === 'string' && value.length > 0 ? value : null;
}

export function normalizePostInteractions(value: unknown, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const interactions: PostInteraction[] = [];

  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') {
      continue;
    }

    const record = candidate as Partial<PostInteraction>;
    if (typeof record.postId !== 'string' || !validPostIds.has(record.postId) || typeof record.userId !== 'string') {
      continue;
    }

    const key = `${record.userId}:${record.postId}`;
    if (seen.has(key)) {
      continue;
    }

    const interaction = createEmptyPostInteraction(record.postId, record.userId);
    interaction.vote = validVotes.has(record.vote as VoteValue) ? (record.vote as VoteValue) : 0;
    interaction.reactionId = isReactionId(record.reactionId) ? record.reactionId : null;
    interaction.savedAt = nullableTimestamp(record.savedAt);
    interaction.hiddenAt = nullableTimestamp(record.hiddenAt);
    seen.add(key);
    interactions.push(interaction);
  }

  return interactions;
}

export function normalizeSavedPosts(value: unknown, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const savedPosts: SavedPost[] = [];

  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') {
      continue;
    }

    const record = candidate as Partial<SavedPost>;
    if (typeof record.postId !== 'string' || !validPostIds.has(record.postId) || typeof record.userId !== 'string') {
      continue;
    }

    const key = `${record.userId}:${record.postId}`;
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    savedPosts.push({
      id: typeof record.id === 'string' ? record.id : key,
      postId: record.postId,
      userId: record.userId,
      savedAt: nullableTimestamp(record.savedAt) ?? new Date(0).toISOString(),
    });
  }

  return savedPosts;
}

export function mergeLegacySavedPosts(
  interactions: PostInteraction[],
  savedPosts: SavedPost[],
) {
  const next = interactions.map((interaction) => ({ ...interaction }));

  for (const savedPost of savedPosts) {
    const existing = next.find(
      (interaction) => interaction.postId === savedPost.postId && interaction.userId === savedPost.userId,
    );

    if (existing) {
      existing.savedAt = existing.savedAt ?? savedPost.savedAt;
      continue;
    }

    const interaction = createEmptyPostInteraction(savedPost.postId, savedPost.userId);
    interaction.savedAt = savedPost.savedAt;
    next.push(interaction);
  }

  return next;
}

export function normalizePostReports(value: unknown, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const reports: LocalPostReport[] = [];

  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') {
      continue;
    }

    const record = candidate as Partial<LocalPostReport>;
    if (
      typeof record.postId !== 'string'
      || !validPostIds.has(record.postId)
      || typeof record.reporterId !== 'string'
      || typeof record.reason !== 'string'
      || !validReportReasons.has(record.reason as ReportReason)
    ) {
      continue;
    }

    const key = `${record.reporterId}:${record.postId}`;
    if (seen.has(key)) {
      continue;
    }

    seen.add(key);
    reports.push({
      id: typeof record.id === 'string' ? record.id : `report-${key}`,
      postId: record.postId,
      reporterId: record.reporterId,
      reason: record.reason as ReportReason,
      description: typeof record.description === 'string' ? record.description : undefined,
      createdAt: nullableTimestamp(record.createdAt) ?? new Date(0).toISOString(),
      status: 'submitted',
    });
  }

  return reports;
}

export function normalizeComments(
  value: unknown,
  validPostIds: ReadonlySet<string>,
  validUserIds: ReadonlySet<string>,
) {
  if (!Array.isArray(value)) {
    return [];
  }

  const seen = new Set<string>();
  const comments: Comment[] = [];

  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') {
      continue;
    }

    const record = candidate as Partial<Comment>;
    const content = typeof record.content === 'string' ? record.content.trim() : '';
    if (
      typeof record.id !== 'string'
      || seen.has(record.id)
      || typeof record.postId !== 'string'
      || !validPostIds.has(record.postId)
      || typeof record.authorId !== 'string'
      || !validUserIds.has(record.authorId)
      || content.length === 0
      || content.length > 500
    ) {
      continue;
    }

    seen.add(record.id);
    comments.push({
      id: record.id,
      postId: record.postId,
      authorId: record.authorId,
      content,
      createdAt: nullableTimestamp(record.createdAt) ?? new Date(0).toISOString(),
      parentId: typeof record.parentId === 'string' && record.parentId.length > 0 ? record.parentId : undefined,
      updatedAt: nullableTimestamp(record.updatedAt) ?? undefined,
      isDeleted: record.isDeleted === true,
    });
  }

  return comments;
}

export function normalizePollVotes(value: unknown, validPollIds: ReadonlySet<string>, validOptionIds: ReadonlyMap<string, ReadonlySet<string>>, validUserIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const votes = [] as import('@/types').PollVote[];
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') continue;
    const record = candidate as Partial<import('@/types').PollVote>;
    const key = `${record.userId}:${record.pollId}`;
    if (typeof record.id !== 'string' || typeof record.pollId !== 'string' || typeof record.optionId !== 'string' || typeof record.userId !== 'string' || !validPollIds.has(record.pollId) || !validOptionIds.get(record.pollId)?.has(record.optionId) || !validUserIds.has(record.userId) || seen.has(key)) continue;
    seen.add(key);
    votes.push({ id: record.id, pollId: record.pollId, optionId: record.optionId, userId: record.userId, createdAt: nullableTimestamp(record.createdAt) ?? new Date(0).toISOString() });
  }
  return votes;
}

export function normalizeCommentInteractions(value: unknown, validCommentIds: ReadonlySet<string>, validUserIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const interactions: CommentInteraction[] = [];
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') continue;
    const record = candidate as Partial<CommentInteraction>;
    const key = `${record.userId}:${record.commentId}`;
    if (typeof record.commentId !== 'string' || typeof record.userId !== 'string' || !validCommentIds.has(record.commentId) || !validUserIds.has(record.userId) || !validVotes.has(record.vote as VoteValue) || seen.has(key)) continue;
    seen.add(key);
    interactions.push({ commentId: record.commentId, userId: record.userId, vote: record.vote as VoteValue });
  }
  return interactions;
}

export function normalizeCommentReports(value: unknown, validCommentIds: ReadonlySet<string>, validPostIds: ReadonlySet<string>) {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const reports: LocalCommentReport[] = [];
  for (const candidate of value) {
    if (!candidate || typeof candidate !== 'object') continue;
    const record = candidate as Partial<LocalCommentReport>;
    const key = `${record.reporterId}:${record.commentId}`;
    if (typeof record.commentId !== 'string' || typeof record.postId !== 'string' || typeof record.reporterId !== 'string' || !validCommentIds.has(record.commentId) || !validPostIds.has(record.postId) || !validReportReasons.has(record.reason as ReportReason) || seen.has(key)) continue;
    seen.add(key);
    reports.push({ id: typeof record.id === 'string' ? record.id : `comment-report-${key}`, commentId: record.commentId, postId: record.postId, reporterId: record.reporterId, reason: record.reason as ReportReason, description: typeof record.description === 'string' ? record.description : undefined, createdAt: nullableTimestamp(record.createdAt) ?? new Date(0).toISOString(), status: 'submitted' });
  }
  return reports;
}
