import type { Post, PostClassification } from '@/types';
import { isLocationValue } from '@/constants/locations';

export type FeedSort = 'latest' | 'trending';
export type FeedClassification = 'all' | PostClassification;

export interface FeedFilterState {
  sort: FeedSort;
  classification: FeedClassification;
  location: string;
  lockedOnly: boolean;
}

export const DEFAULT_FEED_FILTERS: FeedFilterState = {
  sort: 'latest',
  classification: 'all',
  location: 'all',
  lockedOnly: false,
};

export const CLASSIFICATION_FILTERS: Array<{ value: FeedClassification; label: string }> = [
  { value: 'all', label: 'سب باتیں' },
  { value: 'pakki-khabar', label: 'پکی خبر' },
  { value: 'afwah', label: 'افواہیں' },
  { value: 'shugh', label: 'صرف شغل' },
  { value: 'jhoot-nikli', label: 'جھوٹ نکلی' },
];

export function getPopularityScore(post: Post, displayedVoteScore = post.voteScore, displayedCommentCount = post.commentCount) {
  return displayedVoteScore + displayedCommentCount * 2;
}

export function filterAndSortPosts(
  posts: Post[],
  filters: FeedFilterState,
  getDisplayedVoteScore: (post: Post) => number = (post) => post.voteScore,
) {
  const filteredPosts = posts.filter((post) => {
    const matchesClassification = filters.classification === 'all' || post.classification === filters.classification;
    const matchesLocation = filters.location === 'all' || post.province === filters.location;
    const matchesLocked = !filters.lockedOnly || post.isLocked;
    return matchesClassification && matchesLocation && matchesLocked;
  });

  return [...filteredPosts].sort((firstPost, secondPost) => {
    if (filters.sort === 'trending') {
      const popularityDifference = getPopularityScore(secondPost, getDisplayedVoteScore(secondPost))
        - getPopularityScore(firstPost, getDisplayedVoteScore(firstPost));
      if (popularityDifference !== 0) {
        return popularityDifference;
      }
    }

    const dateDifference = new Date(secondPost.createdAt).getTime() - new Date(firstPost.createdAt).getTime();
    if (dateDifference !== 0 && !Number.isNaN(dateDifference)) {
      return dateDifference;
    }

    return firstPost.id.localeCompare(secondPost.id);
  });
}

export function isFeedClassification(value: string | null): value is FeedClassification {
  return CLASSIFICATION_FILTERS.some((filter) => filter.value === value);
}

export function isFeedSort(value: string | null): value is FeedSort {
  return value === 'latest' || value === 'trending';
}

export function filtersFromSearchParams(params: URLSearchParams): FeedFilterState {
  const sortValue = params.get('sort');
  const classificationValue = params.get('type');
  const locationValue = params.get('province');
  const sort = isFeedSort(sortValue) ? sortValue : DEFAULT_FEED_FILTERS.sort;
  const classification = isFeedClassification(classificationValue) ? classificationValue : DEFAULT_FEED_FILTERS.classification;
  const lockedOnly = params.get('locked') === 'true';

  return {
    sort,
    classification,
    location: isLocationValue(locationValue) ? locationValue : DEFAULT_FEED_FILTERS.location,
    lockedOnly,
  };
}

export function filtersToSearchParams(filters: FeedFilterState) {
  const params = new URLSearchParams();

  if (filters.sort !== DEFAULT_FEED_FILTERS.sort) {
    params.set('sort', filters.sort);
  }
  if (filters.classification !== DEFAULT_FEED_FILTERS.classification) {
    params.set('type', filters.classification);
  }
  if (filters.location !== DEFAULT_FEED_FILTERS.location) {
    params.set('province', filters.location);
  }
  if (filters.lockedOnly) {
    params.set('locked', 'true');
  }

  return params;
}
