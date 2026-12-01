import { SmilePlus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { REACTION_DEFINITIONS } from '@/constants/reactions';
import { ReactionControl } from '@/components/shared/ReactionControl';
import type { ReactionType } from '@/types';
import { cn } from '@/utils/cn';

export interface ReactionPickerProps {
  counts: Record<ReactionType, number>;
  selected: ReactionType | null;
  onSelect: (reaction: ReactionType) => void;
}

export function ReactionPicker({ counts, selected, onSelect }: ReactionPickerProps) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<'top' | 'bottom'>('bottom');
  const pickerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popularReactions = [...REACTION_DEFINITIONS]
    .sort((first, second) => counts[second.id] - counts[first.id])
    .slice(0, 2);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const closeOnOutsideInteraction = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideInteraction);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideInteraction);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      const triggerBounds = triggerRef.current?.getBoundingClientRect();
      const estimatedPickerHeight = 280;
      if (triggerBounds && triggerBounds.bottom + estimatedPickerHeight > window.innerHeight && triggerBounds.top > estimatedPickerHeight) {
        setPlacement('top');
      } else {
        setPlacement('bottom');
      }

      window.setTimeout(() => {
        pickerRef.current?.querySelector<HTMLButtonElement>('[data-reaction-option]')?.focus();
      }, 0);
    }
  }, [open]);

  const handlePickerKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!open || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      return;
    }

    const options = Array.from(pickerRef.current?.querySelectorAll<HTMLButtonElement>('[data-reaction-option]') ?? []);
    const currentIndex = options.indexOf(document.activeElement as HTMLButtonElement);
    if (options.length === 0) {
      return;
    }

    event.preventDefault();
    if (event.key === 'Home') {
      options[0].focus();
      return;
    }
    if (event.key === 'End') {
      options[options.length - 1].focus();
      return;
    }

    const direction = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
    options[(currentIndex + direction + options.length) % options.length].focus();
  };

  return (
    <div ref={pickerRef} className="relative min-w-0" onKeyDown={handlePickerKeyDown}>
      <div className="flex min-w-0 flex-wrap items-center gap-xs" aria-label="مقبول ردعمل">
        {popularReactions.map((reaction) => {
          const Icon = reaction.icon;
          return (
            <span key={reaction.id} className={cn('inline-flex min-h-8 items-center gap-1 rounded-full bg-background-muted px-sm font-naskh text-caption text-subtle', selected === reaction.id && 'border border-action-secondary text-primary')}>
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              <span dir="ltr">{counts[reaction.id]}</span>
            </span>
          );
        })}
        <button
          type="button"
          ref={triggerRef}
          className="focus-ring inline-flex min-h-10 items-center gap-xs rounded-full border border-border bg-surface px-sm font-naskh text-caption text-secondary hover:border-focus hover:bg-muted"
          aria-label="ردعمل چنیں"
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => setOpen((current) => !current)}
        >
          <SmilePlus aria-hidden="true" className="h-4 w-4" />
          <span>ردعمل</span>
        </button>
      </div>
      {open && (
        <div className={cn(
          'absolute start-0 z-30 w-[min(22rem,calc(100vw-2rem))] rounded-md border border-border bg-surface p-sm shadow-lg',
          placement === 'top' ? 'bottom-full mb-sm' : 'top-full mt-sm',
        )} role="listbox" aria-label="ردعمل منتخب کریں">
          <div className="grid gap-xs sm:grid-cols-2">
            {REACTION_DEFINITIONS.map((reaction) => (
              <ReactionControl
                key={reaction.id}
                reaction={reaction.id}
                count={counts[reaction.id]}
                selected={selected === reaction.id}
                onSelect={(selectedReaction) => {
                  onSelect(selectedReaction);
                  setOpen(false);
                }}
                className="w-full justify-between"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
