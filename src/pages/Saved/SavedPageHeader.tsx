import { Bookmark } from 'lucide-react';

import { Card } from '@/components/ui/Card';
import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function SavedPageHeader({ count }: { count: number }) {
  return (
    <Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><DecorativePattern variant="chai-cup" className="pointer-events-none absolute -end-2 -top-3 h-32 w-36 opacity-40" /><div className="relative"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-action-secondary text-on-secondary"><Bookmark aria-hidden="true" className="h-5 w-5" fill="currentColor" /></span><h1 className="mt-lg font-urdu text-display-small font-bold text-primary">سنبھال کر رکھی ہوئی باتیں</h1><p className="mt-sm font-urdu text-title-large font-semibold text-action-brand">کچھ باتیں بھولنے والی نہیں ہوتیں!</p><p className="mt-md font-naskh text-body-small text-secondary"><span dir="ltr">{count}</span> محفوظ شدہ باتیں</p></div></Card>
  );
}
