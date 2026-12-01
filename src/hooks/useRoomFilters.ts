import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import { DEFAULT_FEED_FILTERS, filtersFromSearchParams, filtersToSearchParams } from '@/utils/feedFilters';
import type { FeedFilterState } from '@/utils/feedFilters';
import type { Room } from '@/types';

export function useRoomFilters(room: Room) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => filtersFromSearchParams(searchParams), [searchParams]);
  const validSubcategoryIds = useMemo(() => new Set(room.subcategories.map((subcategory) => subcategory.id)), [room.subcategories]);
  const rawSubcategory = searchParams.get('subcategory');
  const subcategory = rawSubcategory && validSubcategoryIds.has(rawSubcategory) ? rawSubcategory : 'all';

  useEffect(() => {
    if (!rawSubcategory || validSubcategoryIds.has(rawSubcategory)) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('subcategory');
    setSearchParams(nextParams, { replace: true });
  }, [rawSubcategory, searchParams, setSearchParams, validSubcategoryIds]);

  const updateFilters = useCallback((updates: Partial<FeedFilterState>) => {
    const nextParams = filtersToSearchParams({ ...filters, ...updates });
    if (subcategory !== 'all') {
      nextParams.set('subcategory', subcategory);
    }
    setSearchParams(nextParams);
  }, [filters, setSearchParams, subcategory]);

  const updateSubcategory = useCallback((nextSubcategory: string) => {
    const nextParams = filtersToSearchParams(filters);
    if (nextSubcategory !== 'all' && validSubcategoryIds.has(nextSubcategory)) {
      nextParams.set('subcategory', nextSubcategory);
    }
    setSearchParams(nextParams);
  }, [filters, setSearchParams, validSubcategoryIds]);

  const resetFilters = useCallback(() => {
    setSearchParams(filtersToSearchParams(DEFAULT_FEED_FILTERS));
  }, [setSearchParams]);

  const resetLocation = useCallback(() => {
    updateFilters({ location: DEFAULT_FEED_FILTERS.location });
  }, [updateFilters]);

  return { filters, subcategory, updateFilters, updateSubcategory, resetFilters, resetLocation };
}
