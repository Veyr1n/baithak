import { useRef } from 'react';

import { cn } from '@/utils/cn';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function Tabs({ items, value, onChange, className }: TabsProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const moveFocus = (currentIndex: number, direction: 1 | -1) => {
    const enabledItems = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => !item.disabled);
    const enabledIndex = enabledItems.findIndex(({ index }) => index === currentIndex);
    const nextEnabledIndex = (enabledIndex + direction + enabledItems.length) % enabledItems.length;
    const nextIndex = enabledItems[nextEnabledIndex]?.index;

    if (nextIndex !== undefined) {
      tabRefs.current[nextIndex]?.focus();
      onChange(items[nextIndex].id);
    }
  };

  return (
    <div className={cn('flex max-w-full gap-xs overflow-x-auto border-b border-border', className)} role="tablist" aria-label="حصے">
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(element) => { tabRefs.current[index] = element; }}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`${item.id}-panel`}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            className={cn(
              'focus-ring min-h-11 shrink-0 border-b-2 px-lg py-sm font-naskh text-body-small transition-colors',
              selected ? 'border-action-primary font-semibold text-action-primary' : 'border-transparent text-subtle hover:border-border hover:text-secondary',
              'disabled:pointer-events-none disabled:text-disabled',
            )}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                event.preventDefault();
                moveFocus(index, 1);
              }
              if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                event.preventDefault();
                moveFocus(index, -1);
              }
              if (event.key === 'Home') {
                event.preventDefault();
                const first = items.findIndex((tab) => !tab.disabled);
                if (first >= 0) {
                  tabRefs.current[first]?.focus();
                  onChange(items[first].id);
                }
              }
              if (event.key === 'End') {
                event.preventDefault();
                const last = items.map((tab) => !tab.disabled).lastIndexOf(true);
                if (last >= 0) {
                  tabRefs.current[last]?.focus();
                  onChange(items[last].id);
                }
              }
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
