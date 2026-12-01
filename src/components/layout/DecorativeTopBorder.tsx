import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function DecorativeTopBorder() {
  return (
    <div className="h-10 w-full overflow-hidden bg-brand-brown" aria-hidden="true">
      <DecorativePattern variant="floral-border" className="h-full w-full object-cover" />
    </div>
  );
}
