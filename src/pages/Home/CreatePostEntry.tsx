import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { IconButton } from '@/components/ui/IconButton';

export function CreatePostEntry() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between gap-lg rounded-lg border border-border bg-surface px-xl py-lg shadow-sm">
      <div>
        <p className="font-urdu text-title-large font-semibold text-primary">کچھ سنانا ہے؟</p>
        <p className="mt-xs font-naskh text-body-small text-subtle">کوئی نئی خبر، دلچسپ قصہ یا مزاحیہ بات؟</p>
      </div>
      <IconButton
        icon={<Plus aria-hidden="true" className="h-6 w-6 stroke-[2.5]" />}
        aria-label="کچھ سنانا ہے؟"
        tooltip="نئی بات سنائیں"
        variant="primary"
        size="large"
        className="shrink-0 rounded-full"
        onClick={() => navigate(APP_PATHS.create)}
      />
    </div>
  );
}
