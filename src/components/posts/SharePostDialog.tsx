import { Copy } from 'lucide-react';

import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import type { SharePreview } from '@/hooks/usePostShare';

export interface SharePostDialogProps {
  preview: SharePreview | null;
  onClose: () => void;
  onCopy: () => void;
}

export function SharePostDialog({ preview, onClose, onCopy }: SharePostDialogProps) {
  return (
    <Dialog
      open={Boolean(preview)}
      onClose={onClose}
      title="بات آگے پہنچائیں"
      description="یہاں سے محفوظ preview کا عنوان اور لنک نقل کیا جا سکتا ہے۔"
      footer={<Button onClick={onCopy} startIcon={<Copy aria-hidden="true" className="h-4 w-4" />}>لنک نقل کریں</Button>}
    >
      {preview && (
        <div className="space-y-md">
          <p className="font-urdu text-title-large font-semibold text-primary">{preview.title}</p>
          <Input label="بات کا لنک" value={preview.url} readOnly direction="ltr" onFocus={(event) => event.currentTarget.select()} />
          <p className="font-naskh text-body-small text-subtle">مقامی طور پر بنائی گئی بات دوسرے براؤزر میں لازماً دستیاب نہیں ہوگی۔</p>
        </div>
      )}
    </Dialog>
  );
}
