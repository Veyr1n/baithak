import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function DecorativeTopBorder() {
  return (
    <div className="h-7 w-full overflow-hidden border-b border-[#d49b35]/40 bg-[#4e2a14]" aria-hidden="true">
      <DecorativePattern variant="floral-border" className="h-full w-full object-cover" />
    </div>
  );
}
