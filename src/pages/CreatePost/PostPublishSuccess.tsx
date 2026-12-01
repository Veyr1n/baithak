import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function PostPublishSuccess({ postId, persisted }: { postId: string; persisted: boolean }) {
  const navigate = useNavigate();
  return (
    <Card variant="highlighted" className="relative mx-auto flex min-h-[480px] max-w-2xl items-center justify-center overflow-hidden px-xl py-3xl text-center">
      <DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-6 -top-6 h-36 w-36 opacity-40" />
      <div className="relative max-w-lg">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-status-subtle-success text-status-success"><CheckCircle2 aria-hidden="true" className="h-10 w-10" /></span>
        <h1 className="mt-xl font-urdu text-display-small font-bold text-primary">بات پہنچ گئی!</h1>
        <p className="mt-md font-naskh text-body leading-loose text-secondary">اب دیکھتے ہیں بیٹھک والے کیا کہتے ہیں۔</p>
        {!persisted && <p className="mt-lg rounded-md bg-status-subtle-warning px-md py-sm font-naskh text-body-small text-status-warning">یہ بات فی الحال اسی browser session میں موجود ہے؛ مستقل Local Storage دستیاب نہیں تھی۔</p>}
        <div className="mt-xl flex flex-wrap justify-center gap-md"><Button onClick={() => navigate(APP_PATHS.post(postId))}>اپنی بات دیکھیں</Button><Button variant="outline" onClick={() => navigate(APP_PATHS.home)}>صحن میں واپس جائیں</Button></div>
      </div>
    </Card>
  );
}
