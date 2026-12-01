import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

import { LOCATION_OPTIONS } from '@/constants/locations';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select } from '@/components/ui/Select';
import type { FeedFilterState } from '@/utils/feedFilters';
import { cn } from '@/utils/cn';

export interface FeedToolbarProps {
  filters: FeedFilterState;
  resultCount: number;
  onUpdate: (updates: Partial<FeedFilterState>) => void;
  onReset: () => void;
}

export function FeedToolbar({ filters, resultCount, onUpdate, onReset }: FeedToolbarProps) {
  const [additionalOpen, setAdditionalOpen] = useState(false);
  const hasFilters = filters.sort !== 'latest' || filters.classification !== 'all' || filters.location !== 'all' || filters.lockedOnly;

  return (
    <section className="rounded-lg border border-border bg-surface p-lg shadow-sm" aria-label="باتوں کے فلٹر">
      <div className="flex flex-wrap items-center justify-between gap-md">
        <div className="flex items-center gap-sm"><SlidersHorizontal aria-hidden="true" className="h-5 w-5 text-action-brand" /><h2 className="font-urdu text-title-large font-semibold text-primary">باتوں کی چھان بین</h2></div>
        <span className="font-naskh text-body-small text-subtle"><span dir="ltr">{resultCount}</span> باتیں</span>
      </div>
      <div className="mt-lg flex flex-wrap items-center gap-sm">
        <FilterChip selected={filters.sort === 'latest'} onClick={() => onUpdate({ sort: 'latest' })}>تازہ ترین</FilterChip>
        <FilterChip selected={filters.sort === 'trending'} onClick={() => onUpdate({ sort: 'trending' })}>گرما گرم</FilterChip>
        <FilterChip selected={filters.classification === 'pakki-khabar'} onClick={() => onUpdate({ classification: filters.classification === 'pakki-khabar' ? 'all' : 'pakki-khabar' })}>پکی خبر</FilterChip>
        <FilterChip selected={filters.classification === 'shugh'} onClick={() => onUpdate({ classification: filters.classification === 'shugh' ? 'all' : 'shugh' })}>صرف شغل</FilterChip>
        <Button variant="ghost" size="small" startIcon={<SlidersHorizontal aria-hidden="true" className="h-4 w-4" />} aria-expanded={additionalOpen} onClick={() => setAdditionalOpen((current) => !current)}>مزید فلٹر</Button>
        {hasFilters && <Button variant="ghost" size="small" startIcon={<RotateCcw aria-hidden="true" className="h-4 w-4" />} onClick={onReset}>صاف کریں</Button>}
      </div>
      {additionalOpen && (
        <div className="mt-md flex flex-wrap items-center gap-sm rounded-md bg-background-muted p-md">
          <FilterChip selected={filters.classification === 'all'} onClick={() => onUpdate({ classification: 'all' })}>سب باتیں</FilterChip>
          <FilterChip selected={filters.classification === 'afwah'} onClick={() => onUpdate({ classification: filters.classification === 'afwah' ? 'all' : 'afwah' })}>افواہیں</FilterChip>
          <FilterChip selected={filters.classification === 'jhoot-nikli'} onClick={() => onUpdate({ classification: filters.classification === 'jhoot-nikli' ? 'all' : 'jhoot-nikli' })}>جھوٹ نکلی</FilterChip>
          <FilterChip selected={filters.lockedOnly} onClick={() => onUpdate({ lockedOnly: !filters.lockedOnly })}>اندر کی بات</FilterChip>
        </div>
      )}
      <div className={cn('mt-lg max-w-sm', additionalOpen && 'border-t border-border pt-lg')}>
        <Select label="علاقہ" value={filters.location} onChange={(event) => onUpdate({ location: event.target.value })} options={LOCATION_OPTIONS.map((option) => ({ value: option.value, label: option.label }))} />
      </div>
    </section>
  );
}
