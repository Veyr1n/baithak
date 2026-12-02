import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';

export function CreatePostEntry() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between gap-lg rounded-lg border border-border bg-surface px-xl py-lg shadow-sm">
      <div>
        <p className="font-urdu text-title-large font-semibold text-primary">کچھ سنانا ہے؟</p>
        <p className="mt-xs font-naskh text-body-small text-subtle">کوئی نئی خبر، دلچسپ قصہ یا مزاحیہ بات؟</p>
      </div>
      <button
        type="button"
        aria-label="کچھ سنانا ہے؟"
        title="نئی بات سنائیں"
        onClick={() => navigate(APP_PATHS.create)}
        className="focus-ring inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-action-primary text-on-primary shadow-sm transition-colors hover:bg-action-primary-hover active:bg-action-primary-pressed"
      >
        <Plus aria-hidden="true" className="h-6 w-6 stroke-[2.5]" />
      </button>
    </div>
  );
}
