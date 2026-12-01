import { useEffect, useState } from 'react';

import { REPORT_REASONS } from '@/constants/report-reasons';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Radio } from '@/components/ui/Radio';
import { Textarea } from '@/components/ui/Textarea';
import type { ReportReason } from '@/types';

export interface ReportPostDialogProps {
  open: boolean;
  postId: string;
  onClose: () => void;
}

export function ReportPostDialog({ open, postId, onClose }: ReportPostDialogProps) {
  const { hasReported, submitReport } = useBaithak();
  const { showToast } = useToast();
  const [reason, setReason] = useState<ReportReason | ''>('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const alreadyReported = hasReported(postId);

  useEffect(() => {
    if (open) {
      setReason('');
      setDescription('');
      setError('');
    }
  }, [open, postId]);

  const handleSubmit = () => {
    const trimmedDescription = description.trim();
    if (!reason) {
      setError('براہ کرم رپورٹ کی وجہ منتخب کریں۔');
      return;
    }

    if (reason === 'other' && !trimmedDescription) {
      setError('اس وجہ کے لیے مزید تفصیل لکھیں۔');
      return;
    }

    const result = submitReport(postId, reason, trimmedDescription);
    if (result.status === 'duplicate') {
      setError('آپ یہ بات پہلے رپورٹ کر چکے ہیں۔');
      return;
    }

    if (!result.persisted) {
      showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
      return;
    }

    showToast({ title: 'آپ کی رپورٹ اس آلے پر محفوظ ہو گئی ہے۔', variant: 'success' });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="یہ بات ٹھیک نہیں؟"
      description="ہمیں بتائیں کہ اس بات میں کیا مسئلہ ہے۔"
      tone="warning"
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>رہنے دیں</Button>
          <Button onClick={handleSubmit} disabled={alreadyReported}>رپورٹ کریں</Button>
        </>
      )}
    >
      <div className="space-y-lg">
        {alreadyReported && <InlineAlert variant="information" title="آپ یہ بات پہلے رپورٹ کر چکے ہیں۔">ایک ہی بات کو بار بار رپورٹ کرنے کی ضرورت نہیں۔</InlineAlert>}
        <fieldset disabled={alreadyReported}>
          <legend className="font-naskh text-body-small font-semibold text-primary">رپورٹ کی وجہ</legend>
          <div className="mt-md space-y-md">
            {REPORT_REASONS.map((reportReason) => (
              <Radio
                key={reportReason.value}
                name={`report-reason-${postId}`}
                value={reportReason.value}
                label={reportReason.label}
                checked={reason === reportReason.value}
                onChange={() => {
                  setReason(reportReason.value);
                  setError('');
                }}
              />
            ))}
          </div>
          <div className="mt-lg">
            <Textarea
              label="مزید تفصیل"
              placeholder="اگر آپ کچھ اور بتانا چاہیں..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={300}
              showCharacterCount
              required={reason === 'other'}
              error={error}
            />
          </div>
        </fieldset>
        {!alreadyReported && error && <p className="font-naskh text-body-small text-status-error" role="alert">{error}</p>}
      </div>
    </Dialog>
  );
}
