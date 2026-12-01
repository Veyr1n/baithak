import { RotateCcw, SlidersHorizontal } from 'lucide-react';

import { GOSSIP_ROOMS } from '@/constants/room-config';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { Select } from '@/components/ui/Select';
import type { SavedFilterState, SavedSort } from '@/utils/savedPostFilters';

export function SavedToolbar({ filters, resultCount, onUpdate, onReset }: { filters: SavedFilterState; resultCount: number; onUpdate: (updates: Partial<SavedFilterState>) => void; onReset: () => void }) {
  const hasFilters = filters.classification !== 'all' || filters.roomId !== 'all' || filters.sort !== 'recently-saved' || filters.lockedOnly;
  return (
    <section className="rounded-lg border border-border bg-surface p-lg shadow-sm" aria-label="محفوظ شدہ باتوں کے فلٹر">
      <div className="flex flex-wrap items-center justify-between gap-md"><div className="flex items-center gap-sm"><SlidersHorizontal aria-hidden="true" className="h-5 w-5 text-action-brand" /><h2 className="font-urdu text-title-large font-semibold text-primary">محفوظ شدہ باتوں کی چھان بین</h2></div><span className="font-naskh text-body-small text-subtle"><span dir="ltr">{resultCount}</span> باتیں</span></div>
      <div className="mt-lg flex flex-wrap gap-sm"><FilterChip selected={filters.classification === 'all'} onClick={() => onUpdate({ classification: 'all' })}>سب باتیں</FilterChip><FilterChip selected={filters.classification === 'shugh'} onClick={() => onUpdate({ classification: filters.classification === 'shugh' ? 'all' : 'shugh' })}>صرف شغل</FilterChip><FilterChip selected={filters.classification === 'afwah'} onClick={() => onUpdate({ classification: filters.classification === 'afwah' ? 'all' : 'afwah' })}>افواہیں</FilterChip><FilterChip selected={filters.classification === 'pakki-khabar'} onClick={() => onUpdate({ classification: filters.classification === 'pakki-khabar' ? 'all' : 'pakki-khabar' })}>پکی خبر</FilterChip><FilterChip selected={filters.classification === 'jhoot-nikli'} onClick={() => onUpdate({ classification: filters.classification === 'jhoot-nikli' ? 'all' : 'jhoot-nikli' })}>جھوٹ نکلی</FilterChip><FilterChip selected={filters.lockedOnly} onClick={() => onUpdate({ lockedOnly: !filters.lockedOnly })}>اندر کی بات</FilterChip>{hasFilters && <Button variant="ghost" size="small" startIcon={<RotateCcw aria-hidden="true" className="h-4 w-4" />} onClick={onReset}>صاف کریں</Button>}</div>
      <div className="mt-lg grid gap-md sm:grid-cols-2"><Select label="کمرہ" value={filters.roomId} onChange={(event) => onUpdate({ roomId: event.target.value })} options={[{ value: 'all', label: 'تمام کمرے' }, ...GOSSIP_ROOMS.map((room) => ({ value: room.id, label: room.title }))]} /><Select label="ترتیب" value={filters.sort} onChange={(event) => onUpdate({ sort: event.target.value as SavedSort })} options={[{ value: 'recently-saved', label: 'حال ہی میں محفوظ کی گئی' }, { value: 'earliest-saved', label: 'پہلے محفوظ کی گئی' }, { value: 'latest', label: 'تازہ ترین پوسٹس' }, { value: 'popular', label: 'سب سے زیادہ مشہور' }]} /></div>
    </section>
  );
}
