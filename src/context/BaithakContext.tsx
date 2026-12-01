import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { STORAGE_KEYS } from '@/constants/storage';
import { APP_PATHS } from '@/constants/navigation';
import { LAYOUT_USER } from '@/data/layout-data';
import { seedComments, seedPosts, seedRooms, seedUsers } from '@/data/seed';
import { normalizeLocalProfile, profileToUser } from '@/services/profile.service';
import { ACHIEVEMENTS } from '@/constants/achievements';
import { REWARDS } from '@/constants/rewards';
import { addNotification, normalizeNotifications, type LocalNotification } from '@/services/notification.service';
import { creditTea, debitTea, earnedTea as calculateEarnedTea, localDateInPakistan, normalizeWalletState, spentTea as calculateSpentTea, teaBalance } from '@/services/wallet.service';
import { achievementProgress, deriveParticipationMetrics, normalizeEarnedAchievements, rankLeaderboard, reputationFromMetrics } from '@/services/gamification.service';
import { BaithakContext } from '@/context/baithak-context';
import { storageService } from '@/services/storage.service';
import {
  mergeLegacySavedPosts,
  normalizeCommentInteractions,
  normalizeCommentReports,
  normalizeComments,
  normalizePollVotes,
  normalizePostInteractions,
  normalizePostReports,
  normalizeSavedPosts,
} from '@/services/interaction.service';
import {
  applyPostOverlays,
  normalizeCreatedPosts,
  normalizeDeletedPostIds,
  normalizePostEdits,
  type PostEditFields,
  type PostEditRecord,
} from '@/services/post.service';
import type {
  Comment,
  CommentInteraction,
  EarnedAchievement,
  LocalCommentReport,
  LocalPostReport,
  LocalUserProfile,
  Notification,
  NotificationCategory,
  NotificationType,
  Post,
  PostInteraction,
  PollVote,
  ReportReason,
  SavedPost,
  TeaWalletState,
  UserPreferences,
  VoteValue,
} from '@/types';
import type { BaithakContextValue } from '@/context/baithak-context';
import {
  createEmptyPostInteraction,
  getDisplayedReactionCounts,
  getDisplayedVoteScore,
  hasActiveInteraction,
} from '@/utils/postInteractions';

const DEFAULT_PREFERENCES: UserPreferences = {
  userId: LAYOUT_USER.id,
  reducedMotion: false,
  notificationsEnabled: true,
  notificationCategories: { tea: true, achievements: true, posts: true, identity: true },
  textSize: 'default',
  readingSpacing: 'default',
};

const notificationCategoryByType: Record<NotificationType, NotificationCategory> = {
  welcome: 'identity',
  'profile-updated': 'identity',
  'daily-reward': 'tea',
  'milestone-reward': 'tea',
  'story-unlock': 'tea',
  achievement: 'achievements',
  'post-published': 'posts',
  'comment-reply': 'posts',
  'report-confirmation': 'posts',
};

const validUserIds = new Set(seedUsers.map((user) => user.id));
const seedPostIds = new Set(seedPosts.map((post) => post.id));
const initialCreatedPosts = normalizeCreatedPosts(
  storageService.initialize<unknown>(STORAGE_KEYS.createdPosts, [], Array.isArray),
  validUserIds,
  seedPostIds,
);
const initialKnownPostIds = new Set([...seedPostIds, ...initialCreatedPosts.map((post) => post.id)]);
const initialPostEdits = normalizePostEdits(
  storageService.initialize<unknown>(STORAGE_KEYS.postEdits, [], Array.isArray),
  initialKnownPostIds,
);
const initialDeletedPostIds = normalizeDeletedPostIds(
  storageService.initialize<unknown>(STORAGE_KEYS.deletedPosts, [], Array.isArray),
  initialKnownPostIds,
);
const initialValidPostIds = new Set(initialKnownPostIds);
const pollDefinitions = seedPosts.flatMap((post) => (post.poll ? [post.poll] : []));
const validPollIds = new Set(pollDefinitions.map((poll) => poll.id));
const validPollOptionIds = new Map(pollDefinitions.map((poll) => [poll.id, new Set(poll.options.map((option) => option.id))]));
const initialComments = normalizeComments(
  storageService.initialize<unknown>(STORAGE_KEYS.comments, [], Array.isArray),
  initialValidPostIds,
  validUserIds,
);
const initialCommentIds = new Set([...seedComments.map((comment) => comment.id), ...initialComments.map((comment) => comment.id)]);

function isValidPreferences(value: unknown): value is UserPreferences {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const preferences = value as Partial<UserPreferences>;
  const categories = preferences.notificationCategories;
  const validCategories = Boolean(categories && typeof categories === 'object'
    && typeof categories.tea === 'boolean'
    && typeof categories.achievements === 'boolean'
    && typeof categories.posts === 'boolean'
    && typeof categories.identity === 'boolean');
  return typeof preferences.userId === 'string'
    && typeof preferences.reducedMotion === 'boolean'
    && typeof preferences.notificationsEnabled === 'boolean'
    && validCategories
    && (preferences.textSize === 'default' || preferences.textSize === 'large')
    && (preferences.readingSpacing === 'default' || preferences.readingSpacing === 'comfortable');
}

function loadPreferences() {
  const stored = storageService.read<unknown>(STORAGE_KEYS.preferences, null);
  const raw = stored && typeof stored === 'object' ? stored as Partial<UserPreferences> : {};
  const preferences: UserPreferences = {
    ...DEFAULT_PREFERENCES,
    ...raw,
    userId: typeof raw.userId === 'string' ? raw.userId : DEFAULT_PREFERENCES.userId,
    notificationCategories: {
      ...DEFAULT_PREFERENCES.notificationCategories,
      ...(raw.notificationCategories && typeof raw.notificationCategories === 'object' ? raw.notificationCategories : {}),
    },
    textSize: raw.textSize === 'large' ? 'large' : 'default',
    readingSpacing: raw.readingSpacing === 'comfortable' ? 'comfortable' : 'default',
  };
  if (!isValidPreferences(preferences)) return DEFAULT_PREFERENCES;

  return preferences.userId === 'guest'
    ? { ...preferences, userId: DEFAULT_PREFERENCES.userId }
    : preferences;
}

export function BaithakProvider({ children }: PropsWithChildren) {
  const [preferences, setPreferences] = useState<UserPreferences>(loadPreferences);
  const currentUserId = preferences.userId || DEFAULT_PREFERENCES.userId;
  const [profile, setProfile] = useState<LocalUserProfile>(() => normalizeLocalProfile(
    storageService.read<unknown>(STORAGE_KEYS.profile, null),
    currentUserId,
  ));
  const [createdPosts, setCreatedPosts] = useState<Post[]>(initialCreatedPosts);
  const [postEdits, setPostEdits] = useState<PostEditRecord[]>(initialPostEdits);
  const [deletedPostIds, setDeletedPostIds] = useState<string[]>(initialDeletedPostIds);
  const [postInteractions, setPostInteractions] = useState<PostInteraction[]>(() => {
    const storedInteractions = storageService.initialize<unknown>(STORAGE_KEYS.postInteractions, [], Array.isArray);
    const storedSavedPosts = storageService.initialize<unknown>(STORAGE_KEYS.savedPosts, [], Array.isArray);
    return mergeLegacySavedPosts(
      normalizePostInteractions(storedInteractions, initialValidPostIds),
      normalizeSavedPosts(storedSavedPosts, initialValidPostIds),
    );
  });
  const [reports, setReports] = useState<LocalPostReport[]>(() =>
    normalizePostReports(
      storageService.initialize<unknown>(STORAGE_KEYS.postReports, [], Array.isArray),
      initialValidPostIds,
    ),
  );
  const [comments, setComments] = useState<Comment[]>(() =>
    initialComments,
  );
  const [wallet, setWallet] = useState<TeaWalletState>(() => normalizeWalletState(storageService.read<unknown>(STORAGE_KEYS.teaWallet, null), currentUserId, LAYOUT_USER.teaBalance));
  const [pollVotes, setPollVotes] = useState<PollVote[]>(() => normalizePollVotes(storageService.read<unknown>(STORAGE_KEYS.pollVotes, []), validPollIds, validPollOptionIds, validUserIds));
  const [commentInteractions, setCommentInteractions] = useState<CommentInteraction[]>(() => normalizeCommentInteractions(storageService.read<unknown>(STORAGE_KEYS.commentInteractions, []), initialCommentIds, validUserIds));
  const [commentReports, setCommentReports] = useState<LocalCommentReport[]>(() => normalizeCommentReports(storageService.read<unknown>(STORAGE_KEYS.commentReports, []), initialCommentIds, initialValidPostIds));
  const [visitedRooms, setVisitedRooms] = useState<string[]>(() => {
    const stored = storageService.read<unknown>(STORAGE_KEYS.visitedRooms, []);
    return Array.isArray(stored) ? [...new Set(stored.filter((roomId): roomId is string => typeof roomId === 'string' && seedRooms.some((room) => room.id === roomId)))] : [];
  });
  const [earnedAchievements, setEarnedAchievements] = useState<EarnedAchievement[]>(() => normalizeEarnedAchievements(storageService.read<unknown>(STORAGE_KEYS.achievements, []), currentUserId));
  const [notifications, setNotifications] = useState<Notification[]>(() => normalizeNotifications(storageService.read<unknown>(STORAGE_KEYS.notifications, []), currentUserId));
  const [persistenceAvailable, setPersistenceAvailable] = useState(() => storageService.isAvailable());
  const interactionsRef = useRef(postInteractions);
  const reportsRef = useRef(reports);
  const commentsRef = useRef(comments);
  const walletRef = useRef(wallet);
  const pollVotesRef = useRef(pollVotes);
  const commentInteractionsRef = useRef(commentInteractions);
  const commentReportsRef = useRef(commentReports);
  const visitedRoomsRef = useRef(visitedRooms);
  const earnedAchievementsRef = useRef(earnedAchievements);
  const notificationsRef = useRef(notifications);
  const availablePosts = useMemo(
    () => applyPostOverlays(seedPosts, createdPosts, postEdits, deletedPostIds),
    [createdPosts, deletedPostIds, postEdits],
  );
  const knownPostIds = useMemo(
    () => new Set([...seedPostIds, ...createdPosts.map((post) => post.id)]),
    [createdPosts],
  );
  const knownPostIdsRef = useRef(knownPostIds);
  const availablePostIdsRef = useRef(new Set(availablePosts.map((post) => post.id)));
  const currentUser = useMemo(
    () => profileToUser(profile, seedUsers.find((user) => user.id === currentUserId)),
    [currentUserId, profile],
  );

  useEffect(() => {
    knownPostIdsRef.current = knownPostIds;
    availablePostIdsRef.current = new Set(availablePosts.map((post) => post.id));
  }, [availablePosts, knownPostIds]);

  useEffect(() => {
    if (!storageService.write(STORAGE_KEYS.preferences, preferences)) {
      setPersistenceAvailable(false);
    }
  }, [preferences]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textSize = preferences.textSize;
    root.dataset.readingSpacing = preferences.readingSpacing;
    root.dataset.reducedMotion = preferences.reducedMotion ? 'true' : 'false';
    return () => {
      delete root.dataset.textSize;
      delete root.dataset.readingSpacing;
      delete root.dataset.reducedMotion;
    };
  }, [preferences.reducedMotion, preferences.readingSpacing, preferences.textSize]);

  useEffect(() => {
    if (storageService.read<unknown>(STORAGE_KEYS.teaWallet, null) === null) {
      if (!storageService.write(STORAGE_KEYS.teaWallet, wallet)) setPersistenceAvailable(false);
    }
  }, [wallet]);

  const commitInteractions = useCallback((nextInteractions: PostInteraction[]) => {
    interactionsRef.current = nextInteractions;
    setPostInteractions(nextInteractions);
    const savedPosts = nextInteractions
      .filter((interaction) => interaction.savedAt !== null)
      .map<SavedPost>((interaction) => ({
        id: `${interaction.userId}-${interaction.postId}`,
        postId: interaction.postId,
        userId: interaction.userId,
        savedAt: interaction.savedAt ?? new Date(0).toISOString(),
      }));
    const persisted = storageService.write(STORAGE_KEYS.postInteractions, nextInteractions)
      && storageService.write(STORAGE_KEYS.savedPosts, savedPosts);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  const commitReports = useCallback((nextReports: LocalPostReport[]) => {
    reportsRef.current = nextReports;
    setReports(nextReports);
    const persisted = storageService.write(STORAGE_KEYS.postReports, nextReports);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  const commitComments = useCallback((nextComments: Comment[]) => {
    commentsRef.current = nextComments;
    setComments(nextComments);
    const persisted = storageService.write(STORAGE_KEYS.comments, nextComments);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  const commitWallet = useCallback((nextWallet: TeaWalletState) => {
    const persisted = storageService.write(STORAGE_KEYS.teaWallet, nextWallet)
      && storageService.write(STORAGE_KEYS.teaTransactions, nextWallet.transactions)
      && storageService.write(STORAGE_KEYS.rewardClaims, nextWallet.rewardClaims)
      && storageService.write(STORAGE_KEYS.unlockedPosts, nextWallet.unlockedPostIds);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    walletRef.current = nextWallet;
    setWallet(nextWallet);
    return true;
  }, []);

  const commitPollVotes = useCallback((nextVotes: PollVote[]) => {
    const persisted = storageService.write(STORAGE_KEYS.pollVotes, nextVotes);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    pollVotesRef.current = nextVotes;
    setPollVotes(nextVotes);
    return true;
  }, []);

  const commitCommentInteractions = useCallback((nextInteractions: CommentInteraction[]) => {
    const persisted = storageService.write(STORAGE_KEYS.commentInteractions, nextInteractions);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    commentInteractionsRef.current = nextInteractions;
    setCommentInteractions(nextInteractions);
    return true;
  }, []);

  const commitCommentReports = useCallback((nextReports: LocalCommentReport[]) => {
    const persisted = storageService.write(STORAGE_KEYS.commentReports, nextReports);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    commentReportsRef.current = nextReports;
    setCommentReports(nextReports);
    return true;
  }, []);

  const commitVisitedRooms = useCallback((nextRooms: string[]) => {
    const persisted = storageService.write(STORAGE_KEYS.visitedRooms, nextRooms);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    visitedRoomsRef.current = nextRooms;
    setVisitedRooms(nextRooms);
    return true;
  }, []);

  const commitAchievements = useCallback((nextAchievements: EarnedAchievement[]) => {
    const persisted = storageService.write(STORAGE_KEYS.achievements, nextAchievements);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    earnedAchievementsRef.current = nextAchievements;
    setEarnedAchievements(nextAchievements);
    return true;
  }, []);

  const commitNotifications = useCallback((nextNotifications: Notification[]) => {
    const persisted = storageService.write(STORAGE_KEYS.notifications, nextNotifications);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    notificationsRef.current = nextNotifications;
    setNotifications(nextNotifications);
    return true;
  }, []);

  const createNotification = useCallback((notification: Omit<LocalNotification, 'id' | 'userId' | 'readAt' | 'dismissedAt'>) => {
    const category = notificationCategoryByType[notification.type];
    if (!preferences.notificationsEnabled || !preferences.notificationCategories[category]) return true;
    const nextNotifications = addNotification(notificationsRef.current, { ...notification, userId: currentUserId });
    if (nextNotifications.length === notificationsRef.current.length) return true;
    return commitNotifications(nextNotifications);
  }, [commitNotifications, currentUserId, preferences.notificationCategories, preferences.notificationsEnabled]);

  const grantReward = useCallback((definition: { id: string; amount: number; title: string }, reason: string, referenceId?: string, claimId = definition.id) => {
    const idempotencyKey = `${claimId}:${currentUserId}`;
    const nextWallet = creditTea(walletRef.current, {
      id: `tea-credit-${idempotencyKey}`,
      amount: definition.amount,
      reason,
      referenceId,
      idempotencyKey,
      createdAt: new Date().toISOString(),
    });
    if (!nextWallet) return false;
    return commitWallet(nextWallet);
  }, [commitWallet, currentUserId]);

  const currentSavedPosts = useMemo(() => postInteractions
    .filter((interaction) => interaction.userId === currentUserId && interaction.savedAt !== null)
    .map<SavedPost>((interaction) => ({ id: `${interaction.userId}-${interaction.postId}`, postId: interaction.postId, userId: interaction.userId, savedAt: interaction.savedAt ?? new Date().toISOString() })), [currentUserId, postInteractions]);
  const hiddenPosts = useMemo(() => availablePosts.filter((post) => postInteractions.some((interaction) => interaction.userId === currentUserId && interaction.postId === post.id && interaction.hiddenAt !== null)), [availablePosts, currentUserId, postInteractions]);
  // Seed posts are public demo fixtures, not the current user's local contribution history.
  // Only persisted local activity is eligible for reputation and milestone reconciliation.
  const participationMetrics = useMemo(() => deriveParticipationMetrics(createdPosts, comments, currentSavedPosts, pollVotes, visitedRooms, wallet.rewardClaims, currentUserId), [comments, createdPosts, currentSavedPosts, currentUserId, pollVotes, visitedRooms, wallet.rewardClaims]);
  const getAchievementProgress = useCallback((achievementId: string) => achievementProgress(participationMetrics, achievementId), [participationMetrics]);
  const reputationPoints = useMemo(() => reputationFromMetrics(participationMetrics, earnedAchievements.length), [earnedAchievements.length, participationMetrics]);
  const leaderboard = useMemo(() => rankLeaderboard(seedUsers, currentUserId, reputationPoints, currentUser), [currentUser, currentUserId, reputationPoints]);

  const syncAchievements = useCallback(() => {
    const newAchievements = ACHIEVEMENTS.filter((achievement) => getAchievementProgress(achievement.id) >= achievement.target && !earnedAchievementsRef.current.some((earned) => earned.achievementId === achievement.id));
    if (newAchievements.length === 0) return;
    const now = new Date().toISOString();
    const nextAchievements = [...earnedAchievementsRef.current, ...newAchievements.map((achievement) => ({ id: `achievement-${currentUserId}-${achievement.id}`, achievementId: achievement.id, userId: currentUserId, earnedAt: now, rewardClaimed: true }))];
    if (!commitAchievements(nextAchievements)) return;
    newAchievements.forEach((achievement) => {
      grantReward(REWARDS.achievement, `نیا تمغہ: ${achievement.title}`, achievement.id, `achievement:${achievement.id}`);
      createNotification({ type: 'achievement', title: 'نیا تمغہ مل گیا!', message: `${achievement.title} حاصل ہو گیا۔`, createdAt: now, targetUrl: `${APP_PATHS.profile}?tab=achievements`, eventId: `achievement:${currentUserId}:${achievement.id}` });
    });
  }, [commitAchievements, createNotification, currentUserId, getAchievementProgress, grantReward]);

  useEffect(() => {
    syncAchievements();
  }, [syncAchievements]);

  const commitCreatedPosts = useCallback((nextCreatedPosts: Post[]) => {
    setCreatedPosts(nextCreatedPosts);
    const persisted = storageService.write(STORAGE_KEYS.createdPosts, nextCreatedPosts);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  const commitPostEdits = useCallback((nextPostEdits: PostEditRecord[]) => {
    setPostEdits(nextPostEdits);
    const persisted = storageService.write(STORAGE_KEYS.postEdits, nextPostEdits);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  const commitDeletedPostIds = useCallback((nextDeletedPostIds: string[]) => {
    setDeletedPostIds(nextDeletedPostIds);
    const persisted = storageService.write(STORAGE_KEYS.deletedPosts, nextDeletedPostIds);
    if (!persisted) {
      setPersistenceAvailable(false);
    }
    return persisted;
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.postInteractions) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        const nextInteractions = normalizePostInteractions(parsed, knownPostIdsRef.current);
        interactionsRef.current = nextInteractions;
        setPostInteractions(nextInteractions);
      }

      if (event.key === STORAGE_KEYS.postReports) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        const nextReports = normalizePostReports(parsed, knownPostIdsRef.current);
        reportsRef.current = nextReports;
        setReports(nextReports);
      }

      if (event.key === STORAGE_KEYS.comments) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        const nextComments = normalizeComments(parsed, knownPostIdsRef.current, validUserIds);
        commentsRef.current = nextComments;
        setComments(nextComments);
      }

      if (event.key === STORAGE_KEYS.createdPosts) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        setCreatedPosts(normalizeCreatedPosts(parsed, validUserIds, seedPostIds));
      }

      if (event.key === STORAGE_KEYS.postEdits) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        setPostEdits(normalizePostEdits(parsed, knownPostIdsRef.current));
      }

      if (event.key === STORAGE_KEYS.deletedPosts) {
        let parsed: unknown = [];
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : [];
        } catch {
          parsed = [];
        }
        setDeletedPostIds(normalizeDeletedPostIds(parsed, knownPostIdsRef.current));
      }

      if (event.key === STORAGE_KEYS.profile) {
        let parsed: unknown = null;
        try {
          parsed = event.newValue ? JSON.parse(event.newValue) : null;
        } catch {
          parsed = null;
        }
        setProfile(normalizeLocalProfile(parsed, currentUserId));
      }

      if (event.key === STORAGE_KEYS.teaWallet) {
        let parsed: unknown = null;
        try { parsed = event.newValue ? JSON.parse(event.newValue) : null; } catch { parsed = null; }
        const nextWallet = normalizeWalletState(parsed, currentUserId, LAYOUT_USER.teaBalance);
        walletRef.current = nextWallet;
        setWallet(nextWallet);
      }

      if (event.key === STORAGE_KEYS.pollVotes) {
        let parsed: unknown = [];
        try { parsed = event.newValue ? JSON.parse(event.newValue) : []; } catch { parsed = []; }
        const nextVotes = normalizePollVotes(parsed, validPollIds, validPollOptionIds, validUserIds);
        pollVotesRef.current = nextVotes;
        setPollVotes(nextVotes);
      }

      if (event.key === STORAGE_KEYS.notifications) {
        let parsed: unknown = [];
        try { parsed = event.newValue ? JSON.parse(event.newValue) : []; } catch { parsed = []; }
        const nextNotifications = normalizeNotifications(parsed, currentUserId);
        notificationsRef.current = nextNotifications;
        setNotifications(nextNotifications);
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [currentUserId]);

  const getPostInteraction = useCallback((postId: string) => {
    return interactionsRef.current.find(
      (interaction) => interaction.postId === postId && interaction.userId === currentUserId,
    ) ?? createEmptyPostInteraction(postId, currentUserId);
  }, [currentUserId]);

  const updateInteraction = useCallback((
    postId: string,
    updater: (interaction: PostInteraction) => PostInteraction,
  ) => {
    const currentInteraction = getPostInteraction(postId);
    const nextInteraction = updater(currentInteraction);
    const otherInteractions = interactionsRef.current.filter(
      (interaction) => !(interaction.postId === postId && interaction.userId === currentUserId),
    );
    const nextInteractions = hasActiveInteraction(nextInteraction)
      ? [...otherInteractions, nextInteraction]
      : otherInteractions;
    return commitInteractions(nextInteractions);
  }, [commitInteractions, currentUserId, getPostInteraction]);

  const canEditPost = useCallback((postId: string) => {
    const post = availablePosts.find((candidate) => candidate.id === postId);
    return Boolean(post && post.authorId === currentUserId);
  }, [availablePosts, currentUserId]);

  const canDeletePost = useCallback((postId: string) => {
    const post = availablePosts.find((candidate) => candidate.id === postId);
    return Boolean(post && post.authorId === currentUserId && createdPosts.some((candidate) => candidate.id === postId));
  }, [availablePosts, createdPosts, currentUserId]);

  const createPost = useCallback((post: Post) => {
    if (knownPostIdsRef.current.has(post.id) || post.authorId !== currentUserId || post.isLocked || !post.title.trim() || !post.content.trim()) {
      return { success: false, persisted: false };
    }
    const persisted = commitCreatedPosts([...createdPosts, post]);
    if (persisted) {
      const eligible = post.classification !== 'afwah' && post.classification !== 'jhoot-nikli';
      if (eligible) {
        const rewardKey = `first-post:${currentUserId}`;
        if (!walletRef.current.rewardClaims.includes(rewardKey)) grantReward(REWARDS.firstPost, REWARDS.firstPost.title, post.id, 'first-post');
      }
      createNotification({ type: 'post-published', title: 'بات پہنچ گئی!', message: 'آپ کی بات بیٹھک میں شامل ہو گئی۔', createdAt: new Date().toISOString(), targetUrl: APP_PATHS.post(post.id), eventId: `post-published:${currentUserId}:${post.id}` });
    }
    return { success: true, persisted };
  }, [commitCreatedPosts, createNotification, createdPosts, currentUserId, grantReward]);

  const updatePost = useCallback((postId: string, fields: PostEditFields) => {
    if (!canEditPost(postId)) {
      return { success: false, persisted: false };
    }
    const nextEdit: PostEditRecord = { ...fields, postId, updatedAt: new Date().toISOString() };
    const nextPostEdits = [...postEdits.filter((edit) => edit.postId !== postId), nextEdit];
    const persisted = commitPostEdits(nextPostEdits);
    return { success: true, persisted };
  }, [canEditPost, commitPostEdits, postEdits]);

  const deletePost = useCallback((postId: string) => {
    if (!canDeletePost(postId) || deletedPostIds.includes(postId)) {
      return false;
    }
    return commitDeletedPostIds([...deletedPostIds, postId]);
  }, [canDeletePost, commitDeletedPostIds, deletedPostIds]);

  const getUserById = useCallback((userId: string) => {
    const baseUser = seedUsers.find((user) => user.id === userId);
    if (!baseUser) return undefined;
    return userId === currentUserId ? currentUser : baseUser;
  }, [currentUser, currentUserId]);

  const saveProfile = useCallback((nextProfile: LocalUserProfile) => {
    if (nextProfile.id !== currentUserId) return false;
    const normalized = normalizeLocalProfile(nextProfile, currentUserId);
    const persisted = storageService.write(STORAGE_KEYS.profile, normalized);
    if (!persisted) {
      setPersistenceAvailable(false);
      return false;
    }
    const completedNow = normalized.onboardingCompleted && !profile.onboardingCompleted;
    setProfile(normalized);
    if (completedNow) {
      grantReward(REWARDS.profileCompleted, REWARDS.profileCompleted.title, currentUserId, 'profile-completed');
      createNotification({ type: 'welcome', title: 'بیٹھک میں خوش آمدید!', message: 'اب آپ اپنی پہچان کے ساتھ بیٹھک میں شامل ہیں۔', createdAt: new Date().toISOString(), targetUrl: APP_PATHS.profile, eventId: `welcome:${currentUserId}` });
    } else {
      createNotification({ type: 'profile-updated', title: 'آپ کی پہچان بدل گئی!', message: 'آپ کی مقامی شناخت محفوظ ہو گئی۔', createdAt: new Date().toISOString(), targetUrl: APP_PATHS.profile, eventId: `profile-updated:${currentUserId}:${normalized.nickname}:${normalized.bio}:${normalized.characterId}` });
    }
    return persisted;
  }, [createNotification, currentUserId, grantReward, profile.onboardingCompleted]);

  const claimDailyCheckin = useCallback(() => {
    const date = localDateInPakistan();
    const claimId = `daily-checkin:${currentUserId}:${date}`;
    if (walletRef.current.rewardClaims.includes(claimId)) return { success: false, persisted: true, alreadyClaimed: true };
    const nextWallet = creditTea(walletRef.current, { id: `tea-credit-${claimId}`, amount: REWARDS.dailyCheckin.amount, reason: REWARDS.dailyCheckin.title, idempotencyKey: claimId, createdAt: new Date().toISOString() });
    if (!nextWallet || !commitWallet(nextWallet)) return { success: false, persisted: false };
    createNotification({ type: 'daily-reward', title: 'ایک اور پیالی حاضر ہے!', message: 'آج کی چائے آپ کی طرف سے نہیں، ہماری طرف سے ہے۔', createdAt: new Date().toISOString(), targetUrl: APP_PATHS.wallet, eventId: claimId });
    return { success: true, persisted: true };
  }, [commitWallet, createNotification, currentUserId]);

  const isUnlocked = useCallback((postId: string) => walletRef.current.unlockedPostIds.includes(postId), []);

  const unlockPost = useCallback((postId: string) => {
    const post = availablePosts.find((candidate) => candidate.id === postId);
    if (!post || !post.isLocked) return { success: false, persisted: false, reason: 'missing' as const };
    if (walletRef.current.unlockedPostIds.includes(postId)) return { success: false, persisted: true, reason: 'already-unlocked' as const };
    const cost = Number.isInteger(post.unlockCost) && (post.unlockCost ?? 0) > 0 ? post.unlockCost ?? 2 : 2;
    if (teaBalance(walletRef.current) < cost) return { success: false, persisted: true, reason: 'insufficient' as const };
    const idempotencyKey = `unlock:${currentUserId}:${postId}`;
    const nextWallet = debitTea(walletRef.current, { id: `tea-debit-${currentUserId}-${postId}`, amount: cost, reason: 'خاص کہانی کھولی', referenceId: postId, idempotencyKey, createdAt: new Date().toISOString() });
    if (!nextWallet) return { success: false, persisted: true, reason: 'insufficient' as const };
    const withUnlock = { ...nextWallet, unlockedPostIds: [...nextWallet.unlockedPostIds, postId] };
    if (!commitWallet(withUnlock)) return { success: false, persisted: false, reason: 'persistence' as const };
    createNotification({ type: 'story-unlock', title: 'اندر کی بات کھل گئی!', message: 'اب چائے کے ساتھ پوری کہانی کا مزہ لیں۔', createdAt: new Date().toISOString(), targetUrl: APP_PATHS.post(postId), eventId: idempotencyKey });
    return { success: true, persisted: true };
  }, [availablePosts, commitWallet, createNotification, currentUserId]);

  const getPollVote = useCallback((pollId: string) => pollVotesRef.current.find((vote) => vote.pollId === pollId && vote.userId === currentUserId), [currentUserId]);

  const getPollResults = useCallback((post: Post) => {
    const options = post.poll?.options ?? [];
    const votes = new Map(options.map((option) => [option.id, option.seedVotes]));
    pollVotesRef.current.filter((vote) => vote.pollId === post.poll?.id).forEach((vote) => votes.set(vote.optionId, (votes.get(vote.optionId) ?? 0) + 1));
    const total = [...votes.values()].reduce((sum, value) => sum + value, 0);
    return Object.fromEntries(options.map((option) => [option.id, { votes: votes.get(option.id) ?? 0, percentage: total > 0 ? Math.round(((votes.get(option.id) ?? 0) / total) * 100) : 0 }]));
  }, []);

  const votePoll = useCallback((post: Post, optionId: string) => {
    if (!post.poll || !post.poll.options.some((option) => option.id === optionId)) return { success: false, persisted: false };
    const existing = pollVotesRef.current.find((vote) => vote.pollId === post.poll?.id && vote.userId === currentUserId);
    const nextVotes = existing ? pollVotesRef.current.map((vote) => vote === existing ? { ...vote, optionId, createdAt: new Date().toISOString() } : vote) : [...pollVotesRef.current, { id: `poll-vote-${currentUserId}-${post.poll.id}`, pollId: post.poll.id, optionId, userId: currentUserId, createdAt: new Date().toISOString() }];
    if (existing?.optionId === optionId) return { success: false, persisted: true, alreadyVoted: true };
    const persisted = commitPollVotes(nextVotes);
    if (!persisted) return { success: false, persisted: false };
    if (!existing) grantReward(REWARDS.firstPoll, REWARDS.firstPoll.title, post.poll.id, 'first-poll');
    return { success: true, persisted: true };
  }, [commitPollVotes, currentUserId, grantReward]);

  const getCommentVote = useCallback((commentId: string) => commentInteractionsRef.current.find((interaction) => interaction.commentId === commentId && interaction.userId === currentUserId)?.vote ?? 0, [currentUserId]);
  const getCommentVoteScore = useCallback((commentId: string) => commentInteractionsRef.current.filter((interaction) => interaction.commentId === commentId).reduce((sum, interaction) => sum + interaction.vote, 0), []);
  const setCommentVote = useCallback((commentId: string, vote: Exclude<VoteValue, 0>) => {
    const existing = commentInteractionsRef.current.find((interaction) => interaction.commentId === commentId && interaction.userId === currentUserId);
    const next = existing?.vote === vote ? commentInteractionsRef.current.filter((interaction) => interaction !== existing) : existing ? commentInteractionsRef.current.map((interaction) => interaction === existing ? { ...interaction, vote } : interaction) : [...commentInteractionsRef.current, { commentId, userId: currentUserId, vote }];
    return commitCommentInteractions(next);
  }, [commitCommentInteractions, currentUserId]);

  const editComment = useCallback((commentId: string, content: string) => {
    const trimmed = content.trim();
    const existing = commentsRef.current.find((comment) => comment.id === commentId);
    if (!existing || existing.authorId !== currentUserId || existing.isDeleted || !trimmed || trimmed.length > 500) return { success: false, persisted: false };
    const next = commentsRef.current.map((comment) => comment.id === commentId ? { ...comment, content: trimmed, updatedAt: new Date().toISOString() } : comment);
    return { success: true, persisted: commitComments(next) };
  }, [commitComments, currentUserId]);

  const deleteComment = useCallback((commentId: string) => {
    const existing = commentsRef.current.find((comment) => comment.id === commentId);
    if (!existing || existing.authorId !== currentUserId || existing.isDeleted) return { success: false, persisted: false };
    const next = commentsRef.current.map((comment) => comment.id === commentId ? { ...comment, content: 'یہ تبصرہ حذف کر دیا گیا ہے۔', isDeleted: true, updatedAt: new Date().toISOString() } : comment);
    return { success: true, persisted: commitComments(next) };
  }, [commitComments, currentUserId]);

  const hasReportedComment = useCallback((commentId: string) => commentReportsRef.current.some((report) => report.commentId === commentId && report.reporterId === currentUserId), [currentUserId]);
  const submitCommentReport = useCallback((commentId: string, postId: string, reason: ReportReason, description?: string) => {
    if (hasReportedComment(commentId)) return { status: 'duplicate' as const, persisted: true };
    const report: LocalCommentReport = { id: `comment-report-${currentUserId}-${commentId}`, commentId, postId, reporterId: currentUserId, reason, description: description || undefined, createdAt: new Date().toISOString(), status: 'submitted' };
    const persisted = commitCommentReports([...commentReportsRef.current, report]);
    if (persisted) createNotification({ type: 'report-confirmation', title: 'آپ کی رپورٹ محفوظ ہو گئی۔', message: 'آپ کی رپورٹ اس آلے پر محفوظ ہو گئی ہے۔', createdAt: report.createdAt, targetUrl: APP_PATHS.post(postId), eventId: `comment-report:${currentUserId}:${commentId}` });
    return { status: 'submitted' as const, persisted };
  }, [commitCommentReports, createNotification, currentUserId, hasReportedComment]);

  const markRoomVisited = useCallback((roomId: string) => {
    if (!seedRooms.some((room) => room.id === roomId) || visitedRoomsRef.current.includes(roomId)) return;
    commitVisitedRooms([...visitedRoomsRef.current, roomId]);
  }, [commitVisitedRooms]);

  const markNotificationRead = useCallback((notificationId: string) => {
    const now = new Date().toISOString();
    const next = notificationsRef.current.map((notification) => notification.id === notificationId ? { ...notification, readAt: notification.readAt ?? now } : notification);
    return commitNotifications(next);
  }, [commitNotifications]);
  const markAllNotificationsRead = useCallback(() => commitNotifications(notificationsRef.current.map((notification) => ({ ...notification, readAt: notification.readAt ?? new Date().toISOString() }))), [commitNotifications]);
  const dismissNotification = useCallback((notificationId: string) => commitNotifications(notificationsRef.current.map((notification) => notification.id === notificationId ? { ...notification, dismissedAt: new Date().toISOString(), readAt: notification.readAt ?? new Date().toISOString() } : notification)), [commitNotifications]);

  const exportLocalData = useCallback(() => ({
    application: 'baithak',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    userId: currentUserId,
    profile,
    preferences,
    createdPosts: createdPosts.filter((post) => post.authorId === currentUserId),
    drafts: storageService.read<unknown>(STORAGE_KEYS.postDrafts, null),
    comments: comments.filter((comment) => comment.authorId === currentUserId),
    postInteractions: postInteractions.filter((interaction) => interaction.userId === currentUserId),
    savedPosts: currentSavedPosts,
    hiddenPostIds: hiddenPosts.map((post) => post.id),
    wallet,
    achievements: earnedAchievements,
    notifications,
    reports: reports.filter((report) => report.reporterId === currentUserId),
  }), [comments, createdPosts, currentSavedPosts, currentUserId, earnedAchievements, hiddenPosts, notifications, postInteractions, preferences, profile, reports, wallet]);

  const resetLocalData = useCallback(() => Object.values(STORAGE_KEYS).every((key) => storageService.remove(key)), []);

  const addComment = useCallback((postId: string, content: string, parentId?: string) => {
    const trimmedContent = content.trim();
    if (!availablePostIdsRef.current.has(postId) || !trimmedContent || trimmedContent.length > 500 || (parentId && ![...seedComments, ...commentsRef.current].some((comment) => comment.id === parentId))) return null;
    const comment: Comment = { id: `comment-${currentUserId}-${postId}-${Date.now()}`, postId, authorId: currentUserId, content: trimmedContent, createdAt: new Date().toISOString(), parentId: parentId || undefined };
    const persisted = commitComments([...commentsRef.current, comment]);
    if (persisted && !walletRef.current.rewardClaims.includes(`first-comment:${currentUserId}`)) grantReward(REWARDS.firstComment, REWARDS.firstComment.title, comment.id, 'first-comment');
    return { comment, persisted };
  }, [commitComments, currentUserId, grantReward]);

  const getComments = useCallback((postId: string) => {
    return [
      ...seedComments.filter((comment) => comment.postId === postId),
      ...commentsRef.current.filter((comment) => comment.postId === postId),
    ].sort((first, second) => first.createdAt.localeCompare(second.createdAt));
  }, []);

  const getDisplayedCommentCount = useCallback((post: Post) => {
    return post.commentCount + commentsRef.current.filter((comment) => comment.postId === post.id && !comment.isDeleted).length;
  }, []);

  const value = useMemo<BaithakContextValue>(
    () => ({
      preferences,
      currentUserId,
      teaBalance: teaBalance(wallet),
      savedPosts: currentSavedPosts,
      postInteractions,
      reports,
      comments,
      availablePosts,
      profile,
      currentUser,
      persistenceAvailable,
      updatePreferences: (nextPreferences) => {
        setPreferences((currentPreferences) => ({
          ...currentPreferences,
          ...nextPreferences,
        }));
      },
      getPostInteraction,
      getDisplayedVoteScore: (post) => getDisplayedVoteScore(post, getPostInteraction(post.id)),
      getReactionCounts: (post) => getDisplayedReactionCounts(post, getPostInteraction(post.id)),
      setVote: (postId, vote) => {
        updateInteraction(postId, (interaction) => ({
          ...interaction,
          vote: interaction.vote === vote ? 0 : vote,
        }));
      },
      setReaction: (postId, reactionId) => {
        updateInteraction(postId, (interaction) => ({
          ...interaction,
          reactionId: interaction.reactionId === reactionId ? null : reactionId,
        }));
      },
      savePost: (postId, savedAt) => updateInteraction(postId, (interaction) => ({
        ...interaction,
        savedAt: interaction.savedAt ?? savedAt ?? new Date().toISOString(),
      })),
      unsavePost: (postId) => updateInteraction(postId, (interaction) => ({
        ...interaction,
        savedAt: null,
      })),
      isSaved: (postId) => getPostInteraction(postId).savedAt !== null,
      hidePost: (postId) => updateInteraction(postId, (interaction) => ({
        ...interaction,
        hiddenAt: interaction.hiddenAt ?? new Date().toISOString(),
      })),
      unhidePost: (postId) => updateInteraction(postId, (interaction) => ({
        ...interaction,
        hiddenAt: null,
      })),
      isHidden: (postId) => getPostInteraction(postId).hiddenAt !== null,
      hasReported: (postId) => reportsRef.current.some(
        (report) => report.postId === postId && report.reporterId === currentUserId,
      ),
      submitReport: (postId, reason, description) => {
        const duplicate = reportsRef.current.some(
          (report) => report.postId === postId && report.reporterId === currentUserId,
        );
        if (duplicate) {
          return { status: 'duplicate', persisted: true };
        }

        const report: LocalPostReport = {
          id: `report-${currentUserId}-${postId}`,
          postId,
          reporterId: currentUserId,
          reason,
          description: description || undefined,
          createdAt: new Date().toISOString(),
          status: 'submitted',
        };
        const persisted = commitReports([...reportsRef.current, report]);
        if (persisted) createNotification({ type: 'report-confirmation', title: 'آپ کی رپورٹ محفوظ ہو گئی۔', message: 'آپ کی رپورٹ اس آلے پر محفوظ ہو گئی ہے۔', createdAt: report.createdAt, targetUrl: APP_PATHS.post(postId), eventId: `post-report:${currentUserId}:${postId}` });
        return { status: 'submitted', persisted };
      },
      getComments,
      getDisplayedCommentCount,
      addComment,
      createPost,
      updatePost,
      deletePost,
      canEditPost,
      canDeletePost,
      getUserById,
      saveProfile,
      wallet,
      teaTransactions: wallet.transactions,
      earnedTea: calculateEarnedTea(wallet),
      spentTea: calculateSpentTea(wallet),
      claimDailyCheckin,
      isUnlocked,
      unlockPost,
      pollVotes,
      getPollVote,
      getPollResults,
      votePoll,
      commentInteractions,
      commentReports,
      getCommentVote,
      getCommentVoteScore,
      setCommentVote,
      editComment,
      deleteComment,
      hasReportedComment,
      submitCommentReport,
      visitedRooms,
      markRoomVisited,
      earnedAchievements,
      getAchievementProgress,
      leaderboard,
      reputationPoints,
      notifications,
      unreadNotifications: notifications.filter((notification) => !notification.readAt && !notification.dismissedAt).length,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      hiddenPosts,
      exportLocalData,
      resetLocalData,
    }),
    [addComment, availablePosts, canDeletePost, canEditPost, claimDailyCheckin, commentInteractions, commentReports, comments, commitReports, createNotification, createPost, currentSavedPosts, currentUser, currentUserId, deleteComment, deletePost, dismissNotification, earnedAchievements, editComment, exportLocalData, getAchievementProgress, getCommentVote, getCommentVoteScore, getComments, getDisplayedCommentCount, getPollResults, getPollVote, getPostInteraction, getUserById, hasReportedComment, hiddenPosts, isUnlocked, leaderboard, markAllNotificationsRead, markNotificationRead, markRoomVisited, notifications, persistenceAvailable, pollVotes, postInteractions, preferences, profile, reports, reputationPoints, resetLocalData, saveProfile, setCommentVote, submitCommentReport, unlockPost, updatePost, updateInteraction, votePoll, visitedRooms, wallet],
  );

  return <BaithakContext.Provider value={value}>{children}</BaithakContext.Provider>;
}
