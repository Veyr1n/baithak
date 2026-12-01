import { ImagePlus, LoaderCircle, X } from 'lucide-react';
import { useId, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { compressLocalImage } from '@/utils/imageCompression';

export function ImageAttachment({ value, error, onChange, onError }: { value?: string; error?: string; onChange: (value?: string) => void; onError: (message?: string) => void }) {
  const inputId = useId();
  const [busy, setBusy] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    onError(undefined);
    try {
      onChange(await compressLocalImage(file));
    } catch (caught) {
      onChange(undefined);
      onError(caught instanceof Error ? caught.message : 'تصویر شامل نہیں کی جا سکی۔');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <span className="mb-sm block font-naskh text-body-small font-semibold text-primary">تصویر شامل کریں</span>
      <p className="mb-md font-naskh text-body-small text-subtle">اگر چاہیں تو اپنی بات کے ساتھ تصویر بھی شامل کریں۔</p>
      {value ? (
        <div className="relative max-w-sm overflow-hidden rounded-md border border-border bg-background-muted p-sm">
          <img src={value} alt="منتخب تصویر" className="max-h-56 w-full rounded-sm object-contain" />
          <Button type="button" variant="ghost" size="small" className="mt-sm" startIcon={<X aria-hidden="true" className="h-4 w-4" />} onClick={() => onChange(undefined)}>تصویر ہٹا دیں</Button>
        </div>
      ) : (
        <label htmlFor={inputId} className={cn('flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-border bg-background-muted px-lg py-xl text-center hover:border-focus', error && 'border-status-error')}>
          {busy ? <LoaderCircle aria-label="تصویر تیار ہو رہی ہے" className="h-7 w-7 animate-spin text-action-brand" /> : <ImagePlus aria-hidden="true" className="h-7 w-7 text-action-brand" />}
          <span className="mt-sm font-naskh text-body-small font-semibold text-secondary">{busy ? 'تصویر تیار ہو رہی ہے...' : 'تصویر منتخب کریں'}</span>
          <span className="mt-xs font-naskh text-caption text-subtle">JPEG، PNG یا WebP · زیادہ سے زیادہ 2 MB</span>
          <input id={inputId} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy} onChange={(event) => { void handleFile(event.target.files?.[0]); event.currentTarget.value = ''; }} />
        </label>
      )}
      {error && <p className="mt-xs font-naskh text-body-small text-status-error" role="alert">{error}</p>}
    </div>
  );
}
