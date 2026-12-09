export type PostClassification =
  | 'shugh'
  | 'afwah'
  | 'pakki-khabar'
  | 'jhoot-nikli';

export type VoteValue = -1 | 0 | 1;

export type ReactionType = 'surprise' | 'laughter' | 'tea' | 'shock' | 'suspicious' | 'enough';

export type TeaTransactionType = 'credit' | 'debit';

export type NotificationType =
  | 'welcome'
  | 'post-published'
  | 'profile-updated'
  | 'daily-reward'
  | 'milestone-reward'
  | 'achievement'
  | 'story-unlock'
  | 'report-confirmation'
  | 'comment-reply';

export type NotificationCategory = 'tea' | 'achievements' | 'posts' | 'identity';
export type TextSizePreference = 'default' | 'large';
export type ReadingSpacingPreference = 'default' | 'comfortable';

export type BaithakCharacter =
  | 'چھوٹی آپا'
  | 'نیلا طوطا'
  | 'بڑا بزرگ'
  | 'چائے والا'
  | 'محلے کی آنٹی'
  | 'خاموش جاسوس';

export interface User {
  id: string;
  displayName: string;
  handle: string;
  avatarReference: string;
  character?: BaithakCharacter;
  bio?: string;
  createdAt: string;
}

export interface LocalUserProfile {
  id: string;
  nickname: string;
  characterId: string;
  avatar: string;
  bio: string;
  province: string | null;
  city: string | null;
  joinedAt: string;
  onboardingCompleted: boolean;
}

export interface Post {
  id: string;
  authorId: string;
  roomId: string;
  subcategoryId?: string;
  title: string;
  content: string;
  excerpt?: string;
  classification: PostClassification;
  province: string;
  city: string;
  isTrending: boolean;
  isLocked: boolean;
  unlockCost?: number;
  optionalImage?: string;
  anonymous?: boolean;
  tags?: string[];
  reactions?: Record<string, number>;
  poll?: CommunityPoll;
  createdAt: string;
  updatedAt?: string;
  isEdited?: boolean;
  commentCount: number;
  voteScore: number;
}

export interface RoomSubcategory {
  id: string;
  label: string;
}

export interface Room {
  id: string;
  route: string;
  title: string;
  tagline: string;
  description: string;
  iconReference: string;
  illustrationReference: string;
  subcategories: RoomSubcategory[];
  decorativeAccent?: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
  parentId?: string;
  updatedAt?: string;
  isDeleted?: boolean;
}

export interface CommunityPollOption {
  id: string;
  label: string;
  seedVotes: number;
}

export interface CommunityPoll {
  id: string;
  question: string;
  options: CommunityPollOption[];
  note: string;
}

export interface PollVote {
  id: string;
  pollId: string;
  optionId: string;
  userId: string;
  createdAt: string;
}

export interface CommentInteraction {
  commentId: string;
  userId: string;
  vote: VoteValue;
}

export interface LocalCommentReport {
  id: string;
  commentId: string;
  postId: string;
  reporterId: string;
  reason: ReportReason;
  description?: string;
  createdAt: string;
  status: 'submitted';
}

export interface Vote {
  id: string;
  postId: string;
  userId: string;
  value: VoteValue;
  createdAt: string;
}

export interface Reaction {
  id: string;
  postId: string;
  userId: string;
  type: ReactionType;
  createdAt: string;
}

export interface SavedPost {
  id: string;
  postId: string;
  userId: string;
  savedAt: string;
}

export interface PostInteraction {
  postId: string;
  userId: string;
  vote: VoteValue;
  reactionId: ReactionType | null;
  savedAt: string | null;
  hiddenAt: string | null;
}

export type ReportReason =
  | 'misinformation'
  | 'inappropriate-language'
  | 'privacy-violation'
  | 'harassment'
  | 'irrelevant'
  | 'other';

export interface LocalPostReport {
  id: string;
  postId: string;
  reporterId: string;
  reason: ReportReason;
  description?: string;
  createdAt: string;
  status: 'submitted';
}

export interface TeaTransaction {
  id: string;
  userId: string;
  type: TeaTransactionType;
  amount: number;
  reason: string;
  referenceId?: string;
  idempotencyKey: string;
  createdAt: string;
}

export interface TeaWalletState {
  version: 1;
  userId: string;
  openingBalance: number;
  transactions: TeaTransaction[];
  rewardClaims: string[];
  unlockedPostIds: string[];
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  readAt: string | null;
  targetUrl?: string;
  eventId: string;
  dismissedAt?: string | null;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconReference: string;
  target: number;
  rewardAmount: number;
}

export interface EarnedAchievement {
  id: string;
  achievementId: string;
  userId: string;
  earnedAt: string;
  rewardClaimed: boolean;
}

export interface LeaderboardUser {
  userId: string;
  displayName: string;
  character?: BaithakCharacter;
  reputationPoints: number;
  rank: number;
}

export interface UserPreferences {
  userId: string;
  reducedMotion: boolean;
  notificationsEnabled: boolean;
  notificationCategories: Record<NotificationCategory, boolean>;
  textSize: TextSizePreference;
  readingSpacing: ReadingSpacingPreference;
  preferredRoomId?: string;
}

export interface LayoutUser {
  id: string;
  displayName: string;
  character: BaithakCharacter;
  teaBalance: number;
  unreadNotifications: number;
}

export interface TrendingTopic {
  id: string;
  title: string;
  discussionCount: number;
  trend: 'up' | 'steady';
}

export interface LeaderboardEntry {
  id: string;
  userId?: string;
  rank: number;
  displayName: string;
  character: LayoutUser['character'];
  teaCups: number;
  reputationPoints?: number;
}
