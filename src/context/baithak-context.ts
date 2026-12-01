import { createContext } from 'react';

import type {
  Comment,
  CommentInteraction,
  EarnedAchievement,
  LocalCommentReport,
  LocalPostReport,
  LocalUserProfile,
  LeaderboardUser,
  Notification,
  Post,
  PostInteraction,
  PollVote,
  ReactionType,
  ReportReason,
  SavedPost,
  UserPreferences,
  User,
  VoteValue,
  TeaTransaction,
  TeaWalletState,
} from '@/types';

export type ReportSubmissionStatus = 'submitted' | 'duplicate';

export interface ReportSubmissionResult {
  status: ReportSubmissionStatus;
  persisted: boolean;
}

export interface BaithakContextValue {
  preferences: UserPreferences;
  currentUserId: string;
  teaBalance: number;
  savedPosts: SavedPost[];
  postInteractions: PostInteraction[];
  reports: LocalPostReport[];
  comments: Comment[];
  availablePosts: Post[];
  profile: LocalUserProfile;
  currentUser: User;
  persistenceAvailable: boolean;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  getPostInteraction: (postId: string) => PostInteraction;
  getDisplayedVoteScore: (post: Post) => number;
  getReactionCounts: (post: Post) => Record<ReactionType, number>;
  setVote: (postId: string, vote: Exclude<VoteValue, 0>) => void;
  setReaction: (postId: string, reactionId: ReactionType) => void;
  savePost: (postId: string, savedAt?: string) => boolean;
  unsavePost: (postId: string) => boolean;
  isSaved: (postId: string) => boolean;
  hidePost: (postId: string) => boolean;
  unhidePost: (postId: string) => boolean;
  isHidden: (postId: string) => boolean;
  hasReported: (postId: string) => boolean;
  submitReport: (postId: string, reason: ReportReason, description?: string) => ReportSubmissionResult;
  getComments: (postId: string) => Comment[];
  getDisplayedCommentCount: (post: Post) => number;
  addComment: (postId: string, content: string, parentId?: string) => { comment: Comment; persisted: boolean } | null;
  createPost: (post: Post) => { success: boolean; persisted: boolean };
  updatePost: (postId: string, fields: import('@/services/post.service').PostEditFields) => { success: boolean; persisted: boolean };
  deletePost: (postId: string) => boolean;
  canEditPost: (postId: string) => boolean;
  canDeletePost: (postId: string) => boolean;
  getUserById: (userId: string) => User | undefined;
  saveProfile: (profile: LocalUserProfile) => boolean;
  wallet: TeaWalletState;
  teaTransactions: TeaTransaction[];
  earnedTea: number;
  spentTea: number;
  claimDailyCheckin: () => { success: boolean; persisted: boolean; alreadyClaimed?: boolean };
  isUnlocked: (postId: string) => boolean;
  unlockPost: (postId: string) => { success: boolean; persisted: boolean; reason?: 'missing' | 'already-unlocked' | 'insufficient' | 'persistence' };
  pollVotes: PollVote[];
  getPollVote: (pollId: string) => PollVote | undefined;
  getPollResults: (post: Post) => Record<string, { votes: number; percentage: number }>;
  votePoll: (post: Post, optionId: string) => { success: boolean; persisted: boolean; alreadyVoted?: boolean };
  commentInteractions: CommentInteraction[];
  commentReports: LocalCommentReport[];
  getCommentVote: (commentId: string) => VoteValue;
  getCommentVoteScore: (commentId: string) => number;
  setCommentVote: (commentId: string, vote: Exclude<VoteValue, 0>) => boolean;
  editComment: (commentId: string, content: string) => { success: boolean; persisted: boolean };
  deleteComment: (commentId: string) => { success: boolean; persisted: boolean };
  hasReportedComment: (commentId: string) => boolean;
  submitCommentReport: (commentId: string, postId: string, reason: ReportReason, description?: string) => ReportSubmissionResult;
  visitedRooms: string[];
  markRoomVisited: (roomId: string) => void;
  earnedAchievements: EarnedAchievement[];
  getAchievementProgress: (achievementId: string) => number;
  leaderboard: LeaderboardUser[];
  reputationPoints: number;
  notifications: Notification[];
  unreadNotifications: number;
  markNotificationRead: (notificationId: string) => boolean;
  markAllNotificationsRead: () => boolean;
  dismissNotification: (notificationId: string) => boolean;
  hiddenPosts: Post[];
  exportLocalData: () => Record<string, unknown>;
  resetLocalData: () => boolean;
}

export const BaithakContext = createContext<BaithakContextValue | null>(null);
