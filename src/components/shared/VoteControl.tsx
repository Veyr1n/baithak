import { ArrowDown, ArrowUp, LoaderCircle } from 'lucide-react';

import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/utils/cn';

export type VoteSelection = 'up' | 'down' | null;
export type VoteOrientation = 'vertical' | 'horizontal';

export interface VoteControlProps {
  count: number;
  selected?: VoteSelection;
  orientation?: VoteOrientation;
  disabled?: boolean;
  loading?: boolean;
  onVote?: (selection: Exclude<VoteSelection, null>) => void;
  className?: string;
}

export function VoteControl({
  count,
  selected = null,
  orientation = 'vertical',
  disabled = false,
  loading = false,
  onVote,
  className,
}: VoteControlProps) {
  const isVertical = orientation === 'vertical';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-xs rounded-md border border-border bg-surface p-xs',
        isVertical ? 'flex-col' : 'flex-row',
        className,
      )}
      aria-label="بات کی پسندیدگی"
    >
      <IconButton
        icon={<ArrowUp aria-hidden="true" className="h-5 w-5" />}
        aria-label={selected === 'up' ? 'اپنا ووٹ واپس لیں' : 'پسند کا ووٹ دیں'}
        tooltip={selected === 'up' ? 'اپنا ووٹ واپس لیں' : 'پسند کا ووٹ دیں'}
        size="small"
        variant={selected === 'up' ? 'default' : 'subtle'}
        disabled={disabled}
        aria-pressed={selected === 'up'}
        onClick={() => onVote?.('up')}
        className={selected === 'up' ? 'bg-status-success-subtle text-status-success' : undefined}
      />
      <span
        className={cn(
          'min-w-8 text-center font-naskh text-body-small font-semibold',
          count > 0 && 'text-status-success',
          count < 0 && 'text-status-error',
          count === 0 && 'text-subtle',
        )}
        aria-live="polite"
      >
        {loading ? <LoaderCircle aria-label="لوڈ ہو رہا ہے" className="mx-auto h-4 w-4 animate-spin" /> : count}
      </span>
      <IconButton
        icon={<ArrowDown aria-hidden="true" className="h-5 w-5" />}
        aria-label={selected === 'down' ? 'اپنا ووٹ واپس لیں' : 'ناپسند کا ووٹ دیں'}
        tooltip={selected === 'down' ? 'اپنا ووٹ واپس لیں' : 'ناپسند کا ووٹ دیں'}
        size="small"
        variant={selected === 'down' ? 'destructive' : 'subtle'}
        disabled={disabled}
        aria-pressed={selected === 'down'}
        onClick={() => onVote?.('down')}
        className={selected === 'down' ? 'bg-status-error-subtle text-status-error' : undefined}
      />
    </div>
  );
}
