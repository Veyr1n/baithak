export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const percentage = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return <div className="w-full" aria-label={`پیش رفت ${label}`}><div className="mb-xs flex items-center justify-between gap-sm font-naskh text-caption text-subtle"><span>پیش رفت</span><span dir="ltr">{label}</span></div><div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}><div className="h-full rounded-full bg-action-primary transition-[width]" style={{ width: `${percentage}%` }} /></div></div>;
}
