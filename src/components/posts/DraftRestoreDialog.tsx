import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

export function DraftRestoreDialog({ open, onClose, onRestore, onNew }: { open: boolean; onClose: () => void; onRestore: () => void; onNew: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} title="آپ کی ایک ادھوری بات موجود ہے۔" description="کیا آپ اسی بات کو مکمل کرنا چاہیں گے؟" footer={(
      <>
        <Button variant="outline" onClick={onNew}>نئی بات شروع کریں</Button>
        <Button onClick={onRestore}>بات مکمل کریں</Button>
      </>
    )} />
  );
}
