import {
  DEFAULT_SEED_REACTION_COUNTS,
  REACTION_IDS,
  isReactionId,
} from '@/constants/reactions';
import type { Post, PostInteraction, ReactionType } from '@/types';

export function createEmptyPostInteraction(postId: string, userId: string): PostInteraction {
  return {
    postId,
    userId,
    vote: 0,
    reactionId: null,
    savedAt: null,
    hiddenAt: null,
  };
}

export function hasActiveInteraction(interaction: PostInteraction) {
  return interaction.vote !== 0
    || interaction.reactionId !== null
    || interaction.savedAt !== null
    || interaction.hiddenAt !== null;
}

export function getDisplayedVoteScore(post: Post, interaction?: PostInteraction) {
  return post.voteScore + (interaction?.vote ?? 0);
}

export function getSeedReactionCounts(post: Post): Record<ReactionType, number> {
  return REACTION_IDS.reduce((counts, reactionId) => {
    const seedCount = post.reactions?.[reactionId];
    counts[reactionId] = typeof seedCount === 'number' && Number.isFinite(seedCount) && seedCount >= 0
      ? Math.floor(seedCount)
      : DEFAULT_SEED_REACTION_COUNTS[reactionId];
    return counts;
  }, {} as Record<ReactionType, number>);
}

export function getDisplayedReactionCounts(post: Post, interaction?: PostInteraction) {
  const counts = getSeedReactionCounts(post);

  if (interaction?.reactionId && isReactionId(interaction.reactionId)) {
    counts[interaction.reactionId] += 1;
  }

  return counts;
}
