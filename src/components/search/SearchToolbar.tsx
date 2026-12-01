import { RotateCcw, SlidersHorizontal } from 'lucide-react';

import { LOCATION_OPTIONS } from '@/constants/locations';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select } from '@/components/ui/Select';
import type { SearchFilters, SearchSort } from '@/services/search.service';

export function SearchToolbar({ filters, resultCount, onUpdate, onReset }: { filters: SearchFilters; resultCount: number; onUpdate: (updates: Partial<SearchFilters>) => void; onReset: () => void }) {
  const hasFilters = filters.roomId !== 'all' || filters.classification !== 'all' || filters.province !== 'all' || filters.sort !== 'relevance' || filters.lockedOnly;
  return (
    <section className="rounded-lg border border-border bg-surface p-lg shadow-sm" aria-label="تلاش کے فلٹر">
      <div className="flex flex-wrap items-center justify-between gap-md"><div className="flex items-center gap-sm"><SlidersHorizontal aria-hidden="true" className="h-5 w-5 text-action-brand" /><h2 className="font-urdu text-title-large font-semibold text-primary">تلاش کی چھان بین</h2></div><span className="font-naskh text-body-small text-subtle"><span dir="ltr">{resultCount}</span> باتیں</span></div>
      <div className="mt-lg flex flex-wrap items-center gap-sm">
        <FilterChip selected={filters.classification === 'all'} onClick={() => onUpdate({ classification: 'all' })}>سب باتیں</FilterChip>
        <FilterChip selected={filters.classification === 'shugh'} onClick={() => onUpdate({ classification: filters.classification === 'shugh' ? 'all' : 'shugh' })}>صرف شغل</FilterChip>
        <FilterChip selected={filters.classification === 'afwah'} onClick={() => onUpdate({ classification: filters.classification === 'afwah' ? 'all' : 'afwah' })}>افواہیں</FilterChip>
        <FilterChip selected={filters.classification === 'pakki-khabar'} onClick={() => onUpdate({ classification: filters.classification === 'pakki-khabar' ? 'all' : 'pakki-khabar' })}>پکی خبر</FilterChip>
        <FilterChip selected={filters.classification === 'jhoot-nikli'} onClick={() => onUpdate({ classification: filters.classification === 'jhoot-nikli' ? 'all' : 'jhoot-nikli' })}>جھوٹ نکلی</FilterChip>
        <FilterChip selected={filters.lockedOnly} onClick={() => onUpdate({ lockedOnly: !filters.lockedOnly })}>اندر کی بات</FilterChip>
        {hasFilters && <Button variant="ghost" size="small" startIcon={<RotateCcw aria-hidden="true" className="h-4 w-4" />} onClick={onReset}>فلٹر ختم کریں</Button>}
      </div>
      <div className="mt-lg grid gap-md sm:grid-cols-3">
        <Select label="کمرہ" value={filters.roomId} onChange={(event) => onUpdate({ roomId: event.target.value })} options={[{ value: 'all', label: 'تمام کمرے' }, ...GOSSIP_ROOMS.map((room) => ({ value: room.id, label: room.title }))]} />
        <Select label="علاقہ" value={filters.province} onChange={(event) => onUpdate({ province: event.target.value })} options={LOCATION_OPTIONS.map((option) => ({ value: option.value, label: option.label }))} />
        <Select label="ترتیب" value={filters.sort} onChange={(event) => onUpdate({ sort: event.target.value as SearchSort })} options={[{ value: 'relevance', label: 'سب سے متعلقہ' }, { value: 'latest', label: 'تازہ ترین' }, { value: 'trending', label: 'گرما گرم' }]} />
      </div>
    </section>
  );
}
