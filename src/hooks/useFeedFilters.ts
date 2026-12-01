import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import { DEFAULT_FEED_FILTERS, filtersFromSearchParams, filtersToSearchParams } from '@/utils/feedFilters';
import type { FeedFilterState } from '@/utils/feedFilters';

export function useFeedFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromSearchParams(searchParams), [searchParams]);

  const updateFilters = useCallback((updates: Partial<FeedFilterState>) => {
    setSearchParams(filtersToSearchParams({ ...filters, ...updates }));
  }, [filters, setSearchParams]);

  const resetFilters = useCallback(() => {
    setSearchParams(filtersToSearchParams(DEFAULT_FEED_FILTERS));
  }, [setSearchParams]);

  const resetLocation = useCallback(() => {
    updateFilters({ location: DEFAULT_FEED_FILTERS.location });
  }, [updateFilters]);

  return { filters, updateFilters, resetFilters, resetLocation };
}
