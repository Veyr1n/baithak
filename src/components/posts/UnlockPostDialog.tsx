import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Link } from 'react-router-dom';
import { APP_PATHS } from '@/constants/navigation';

export interface UnlockPostDialogProps {
  open: boolean;
  unlockCost: number;
  teaBalance: number;
  onClose: () => void;
  onConfirm: () => void;
}

export function UnlockPostDialog({ open, unlockCost, teaBalance, onClose, onConfirm }: UnlockPostDialogProps) {
  const remainingBalance = teaBalance - unlockCost;
  const canAfford = remainingBalance >= 0;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="اندر کی بات سنیں گے؟"
      description={`اس خاص کہانی کو کھولنے کے لیے ${unlockCost} پیالیوں کی ضرورت ہے۔`}
      tone="warning"
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>ابھی رہنے دیں</Button>
          {canAfford ? <Button variant="secondary" onClick={onConfirm}>جی، بات سنائیں</Button> : <Link to={APP_PATHS.wallet} onClick={onClose} className="focus-ring inline-flex min-h-11 items-center justify-center rounded-md bg-action-secondary px-lg py-sm font-naskh text-body-small font-semibold text-on-secondary">پیالیاں کمائیں</Link>}
        </>
      )}
    >
      <div className="space-y-lg">
        <div className="grid gap-md rounded-md bg-background-muted p-lg sm:grid-cols-3">
          <div><p className="font-naskh text-caption text-subtle">موجودہ بیلنس</p><p className="font-naskh text-title-large font-semibold text-primary" dir="ltr">{teaBalance}</p></div>
          <div><p className="font-naskh text-caption text-subtle">درکار پیالیاں</p><p className="font-naskh text-title-large font-semibold text-primary" dir="ltr">{unlockCost}</p></div>
          <div><p className="font-naskh text-caption text-subtle">باقی بیلنس</p><p className="font-naskh text-title-large font-semibold text-primary" dir="ltr">{remainingBalance}</p></div>
        </div>
        {!canAfford && <InlineAlert variant="warning" title="پیالیاں کم ہیں!">یہ کہانی سننے کے لیے آپ کو کچھ اور پیالیاں چاہییں۔ موجودہ بیلنس: <span dir="ltr">{teaBalance}</span>، ضرورت: <span dir="ltr">{unlockCost}</span>، مزید درکار: <span dir="ltr">{unlockCost - teaBalance}</span></InlineAlert>}
        <InlineAlert variant="information" title="یہ مقامی تجربہ ہے۔">یہ unlock صرف اسی براؤزر اور موجودہ fictional user کے لیے ہے، server-enforced access control نہیں۔</InlineAlert>
      </div>
    </Dialog>
  );
}
