import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

export function UnsavedChangesDialog({ open, onClose, onSave, onDiscard }: { open: boolean; onClose: () => void; onSave: () => void; onDiscard: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} title="بات ادھوری رہ گئی!" description="آپ کی تبدیلیاں ابھی محفوظ نہیں ہوئیں۔" footer={(
      <>
        <Button variant="ghost" onClick={onClose}>رہنے دیں</Button>
        <Button variant="outline" onClick={onDiscard}>بغیر محفوظ کیے جائیں</Button>
        <Button onClick={onSave}>بات محفوظ کریں</Button>
      </>
    )} />
  );
}
