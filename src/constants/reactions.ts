import { Coffee, Hand, Laugh, MessageCircleQuestion, Search, TriangleAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import type { ReactionType } from '@/types';

export const REACTION_DEFINITIONS: ReadonlyArray<{
  id: ReactionType;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'surprise', label: 'اچھا جی؟', icon: MessageCircleQuestion },
  { id: 'laughter', label: 'حد ہو گئی!', icon: TriangleAlert },
  { id: 'tea', label: 'چائے لاؤ', icon: Coffee },
  { id: 'shock', label: 'توبہ توبہ', icon: Hand },
  { id: 'suspicious', label: 'دال میں کچھ کالا ہے', icon: Search },
  { id: 'enough', label: 'بس بھی کریں', icon: Laugh },
];

export const REACTION_IDS = REACTION_DEFINITIONS.map((reaction) => reaction.id);

export const DEFAULT_SEED_REACTION_COUNTS: Record<ReactionType, number> = {
  surprise: 12,
  laughter: 24,
  tea: 8,
  shock: 6,
  suspicious: 4,
  enough: 3,
};

export function isReactionId(value: unknown): value is ReactionType {
  return typeof value === 'string' && REACTION_IDS.includes(value as ReactionType);
}
