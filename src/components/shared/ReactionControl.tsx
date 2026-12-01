import type { ReactionType } from '@/types';
import { REACTION_DEFINITIONS } from '@/constants/reactions';

import { cn } from '@/utils/cn';

export const REACTIONS = REACTION_DEFINITIONS;

export type ReactionId = ReactionType;

export interface ReactionControlProps {
  reaction: ReactionId;
  count?: number;
  selected?: boolean;
  disabled?: boolean;
  onSelect?: (reaction: ReactionId) => void;
  className?: string;
}

export function ReactionControl({
  reaction,
  count = 0,
  selected = false,
  disabled = false,
  onSelect,
  className,
}: ReactionControlProps) {
  const definition = REACTIONS.find((item) => item.id === reaction) ?? REACTIONS[0];
  const Icon = definition.icon;

  return (
    <button
      type="button"
      data-reaction-option
      className={cn(
        'focus-ring inline-flex min-h-11 items-center gap-xs rounded-full border px-md py-xs font-naskh text-body-small transition-colors duration-[var(--motion-duration-fast)]',
        selected
          ? 'border-action-secondary bg-action-secondary text-on-secondary'
          : 'border-border bg-surface text-secondary hover:border-focus hover:bg-muted',
        'disabled:pointer-events-none disabled:border-border disabled:bg-muted disabled:text-disabled',
        className,
      )}
      aria-pressed={selected}
      aria-label={`${definition.label} ${count}`}
      disabled={disabled}
      onClick={() => onSelect?.(reaction)}
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      <span>{definition.label}</span>
      <span className="font-semibold" dir="ltr">{count}</span>
    </button>
  );
}
