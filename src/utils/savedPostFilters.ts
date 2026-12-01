import { GOSSIP_ROOMS } from '@/constants/room-config';
import { isFeedClassification } from '@/utils/feedFilters';
import type { FeedClassification } from '@/utils/feedFilters';

export type SavedSort = 'recently-saved' | 'earliest-saved' | 'latest' | 'popular';

export interface SavedFilterState {
  classification: FeedClassification;
  roomId: string;
  sort: SavedSort;
  lockedOnly: boolean;
}

export const DEFAULT_SAVED_FILTERS: SavedFilterState = {
  classification: 'all',
  roomId: 'all',
  sort: 'recently-saved',
  lockedOnly: false,
};

const validSorts = new Set<SavedSort>(['recently-saved', 'earliest-saved', 'latest', 'popular']);

export function savedFiltersFromSearchParams(params: URLSearchParams): SavedFilterState {
  const roomId = params.get('room');
  const sort = params.get('sort');
  const type = params.get('type');
  return {
    classification: isFeedClassification(type) ? type : 'all',
    roomId: roomId === 'all' || GOSSIP_ROOMS.some((room) => room.id === roomId) ? roomId ?? 'all' : 'all',
    sort: validSorts.has(sort as SavedSort) ? sort as SavedSort : DEFAULT_SAVED_FILTERS.sort,
    lockedOnly: params.get('locked') === 'true',
  };
}

export function savedFiltersToSearchParams(filters: SavedFilterState) {
  const params = new URLSearchParams();
  if (filters.classification !== 'all') params.set('type', filters.classification);
  if (filters.roomId !== 'all') params.set('room', filters.roomId);
  if (filters.sort !== DEFAULT_SAVED_FILTERS.sort) params.set('sort', filters.sort);
  if (filters.lockedOnly) params.set('locked', 'true');
  return params;
}
