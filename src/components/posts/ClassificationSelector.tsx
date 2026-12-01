import { Radio } from '@/components/ui/Radio';
import type { UserPostClassification } from '@/services/post.service';
import type { PostFormErrors } from '@/utils/postValidation';

const options: Array<{ value: UserPostClassification; label: string; description: string }> = [
  { value: 'shugh', label: 'شغل', description: 'ہنسی مذاق اور خیالی قصے' },
  { value: 'afwah', label: 'افواہ', description: 'ایسی بات جس کی ابھی تصدیق نہیں ہوئی' },
  { value: 'pakki-khabar', label: 'پکی خبر', description: 'ایسی بات جس کی تصدیق ہو چکی ہو' },
];

export function ClassificationSelector({ value, error, onChange }: { value: UserPostClassification; error?: PostFormErrors['classification']; onChange: (value: UserPostClassification) => void }) {
  return (
    <fieldset>
      <legend className="font-naskh text-body-small font-semibold text-primary">بات کی نوعیت کیا ہے؟ <span aria-hidden="true" className="ms-xs text-status-error">*</span></legend>
      <div className="mt-md grid gap-md sm:grid-cols-3">
        {options.map((option) => <Radio key={option.value} name="post-classification" value={option.value} label={option.label} description={option.description} checked={value === option.value} onChange={() => onChange(option.value)} />)}
      </div>
      {error && <p className="mt-sm font-naskh text-body-small text-status-error" role="alert">{error}</p>}
      <p className="mt-md rounded-md bg-background-muted px-md py-sm font-naskh text-caption text-subtle">پکی خبر صرف اسی وقت منتخب کریں جب آپ کے پاس قابلِ اعتماد تصدیق ہو۔ یہ خود بیان کردہ نوعیت ہے، بیٹھک کی آزادانہ تصدیق نہیں۔</p>
    </fieldset>
  );
}
