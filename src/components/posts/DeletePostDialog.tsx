import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

export function DeletePostDialog({ open, onClose, onConfirm }: { open: boolean; onClose: () => void; onConfirm: () => void }) {
  const [confirming, setConfirming] = useState(false);

  const handleConfirm = () => {
    setConfirming(true);
    onConfirm();
    setConfirming(false);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="بات واپس لے لیں؟"
      description="یہ بات اور اس سے جڑی گفتگو بیٹھک میں مزید نظر نہیں آئے گی۔"
      tone="destructive"
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>نہیں، رہنے دیں</Button>
          <Button variant="destructive" loading={confirming} onClick={handleConfirm}>جی، بات حذف کریں</Button>
        </>
      )}
    >
      <p className="font-naskh text-body-small text-secondary">حذف کرنے کے بعد یہ بات واپس نہیں لائی جا سکے گی۔</p>
    </Dialog>
  );
}
