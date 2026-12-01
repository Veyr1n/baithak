import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Card } from '@/components/ui/Card';

export default function NotFoundPage() {
  return <section className="flex min-h-[520px] items-center justify-center"><Card variant="highlighted" className="w-full max-w-2xl overflow-hidden p-xl text-center sm:p-3xl"><img src="/illustrations/not-found.svg" alt="راستہ ڈھونڈتا ہوا خیالی طوطا" className="mx-auto h-44 w-64 object-contain" /><p className="mt-lg font-naskh text-caption text-action-brand">بیٹھک کا راستہ</p><h1 className="mt-sm font-urdu text-display-small font-bold text-primary">یہ کون سی گلی ہے؟</h1><p className="mt-md font-urdu text-title-large font-semibold text-secondary">لگتا ہے آپ غلط محلے میں آ گئے ہیں۔</p><div className="mt-xl flex flex-wrap justify-center gap-md"><Link className="focus-ring inline-flex min-h-11 items-center justify-center gap-sm rounded-md bg-action-primary px-lg py-sm font-naskh text-body-small font-semibold text-on-primary hover:bg-action-primary-hover" to={APP_PATHS.home}><ArrowRight aria-hidden="true" className="h-4 w-4" />صحن میں واپس جائیں</Link><Link className="focus-ring inline-flex min-h-11 items-center justify-center gap-sm rounded-md border border-border px-lg py-sm font-naskh text-body-small font-semibold text-primary hover:border-focus hover:bg-muted" to={APP_PATHS.search}><Search aria-hidden="true" className="h-4 w-4" />کوئی بات تلاش کریں</Link></div></Card></section>;
}
