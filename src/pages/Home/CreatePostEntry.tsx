import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Button } from '@/components/ui/Button';

export function CreatePostEntry() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap items-center justify-between gap-lg rounded-lg border border-border bg-surface px-xl py-lg shadow-sm">
      <div>
        <p className="font-urdu text-title-large font-semibold text-primary">کچھ سنانا ہے؟</p>
        <p className="mt-xs font-naskh text-body-small text-subtle">کوئی نئی خبر، دلچسپ قصہ یا مزاحیہ بات؟</p>
      </div>
      <Button startIcon={<Plus aria-hidden="true" className="h-5 w-5" />} onClick={() => navigate(APP_PATHS.create)}>کچھ سنانا ہے؟</Button>
    </div>
  );
}
