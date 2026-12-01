import { Clock3, Search, X } from 'lucide-react';

import { Button } from '@/components/ui/Button';

export function SearchSuggestions({ items, history, activeIndex, onChoose, onRemoveHistory, onClearHistory }: { items: string[]; history: string[]; activeIndex: number; onChoose: (value: string) => void; onRemoveHistory: (value: string) => void; onClearHistory: () => void }) {
  const hasSuggestions = items.length > 0 || history.length > 0;
  if (!hasSuggestions) return null;
  return (
    <div className="absolute inset-x-0 top-full z-40 mt-sm overflow-hidden rounded-lg border border-border bg-surface p-sm shadow-lg" role="listbox" aria-label="تلاش کی تجاویز">
      {items.length > 0 && <div className="p-xs"><p className="px-sm py-xs font-naskh text-caption font-semibold text-subtle">ممکنہ باتیں</p>{items.map((item, index) => <button key={`suggestion-${item}`} type="button" role="option" aria-selected={activeIndex === index} className="focus-ring flex min-h-11 w-full items-center gap-sm rounded-md px-md py-sm text-start font-naskh text-body-small text-primary hover:bg-muted" onMouseDown={(event) => { event.preventDefault(); onChoose(item); }}><Search aria-hidden="true" className="h-4 w-4 shrink-0 text-action-brand" /><span className="truncate">{item}</span></button>)}</div>}
      {history.length > 0 && <div className="border-t border-border p-xs"><div className="flex items-center justify-between gap-sm px-sm py-xs"><p className="flex items-center gap-xs font-naskh text-caption font-semibold text-subtle"><Clock3 aria-hidden="true" className="h-4 w-4" />پچھلی تلاش</p><Button variant="ghost" size="small" onMouseDown={(event) => { event.preventDefault(); onClearHistory(); }}>سب مٹا دیں</Button></div>{history.map((item) => <div key={`history-${item}`} className="flex items-center gap-xs"><button type="button" role="option" aria-selected={activeIndex === items.length + history.indexOf(item)} className="focus-ring flex min-h-10 min-w-0 flex-1 items-center gap-sm rounded-md px-md py-sm text-start font-naskh text-body-small text-secondary hover:bg-muted" onMouseDown={(event) => { event.preventDefault(); onChoose(item); }}><Clock3 aria-hidden="true" className="h-4 w-4 shrink-0 text-subtle" /><span className="truncate">{item}</span></button><Button variant="ghost" size="small" aria-label={`${item} حذف کریں`} onMouseDown={(event) => { event.preventDefault(); onRemoveHistory(item); }}><X aria-hidden="true" className="h-4 w-4" /></Button></div>)}</div>}
    </div>
  );
}
