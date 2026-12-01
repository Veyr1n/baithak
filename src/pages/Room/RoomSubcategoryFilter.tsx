import { FilterChip } from '@/components/ui/FilterChip';
import type { Room } from '@/types';

export function RoomSubcategoryFilter({ room, value, onChange }: { room: Room; value: string; onChange: (value: string) => void }) {
  return (
    <section className="rounded-lg border border-border bg-surface p-lg shadow-sm" aria-label="کمرے کے موضوعات">
      <div className="flex flex-wrap items-center justify-between gap-md">
        <h2 className="font-urdu text-title-large font-semibold text-primary">اس کمرے کے موضوعات</h2>
        <span className="font-naskh text-caption text-subtle">ایک موضوع چنیں اور گپ میں شامل ہوں</span>
      </div>
      <div className="mt-md flex flex-wrap gap-sm">
        <FilterChip selected={value === 'all'} onClick={() => onChange('all')}>سب باتیں</FilterChip>
        {room.subcategories.map((subcategory) => (
          <FilterChip key={subcategory.id} selected={value === subcategory.id} onClick={() => onChange(subcategory.id)}>{subcategory.label}</FilterChip>
        ))}
      </div>
    </section>
  );
}
