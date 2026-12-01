import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { LOCATION_OPTIONS } from '@/constants/locations';
import type { PostFormErrors, PostFormValues } from '@/utils/postValidation';
import type { UserPostClassification } from '@/services/post.service';
import { Button } from '@/components/ui/Button';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { Textarea } from '@/components/ui/Textarea';
import { ClassificationSelector } from '@/components/posts/ClassificationSelector';
import { ImageAttachment } from '@/components/posts/ImageAttachment';
import type { ReactNode } from 'react';

export interface PostEditorFormProps {
  values: PostFormValues;
  errors: PostFormErrors;
  mode: 'create' | 'edit';
  onChange: <Key extends keyof PostFormValues>(field: Key, value: PostFormValues[Key]) => void;
  onSubmit: () => void;
  onPreview: () => void;
  onSaveDraft?: () => void;
  onCancel: () => void;
  headerContent?: ReactNode;
}

export function PostEditorForm({ values, errors, mode, onChange, onSubmit, onPreview, onSaveDraft, onCancel, headerContent }: PostEditorFormProps) {
  const [imageError, setImageError] = useState<string>();
  const selectedRoom = GOSSIP_ROOMS.find((room) => room.id === values.roomId) ?? GOSSIP_ROOMS[0];
  const cities = useMemo(() => LOCATION_OPTIONS.find((option) => option.value === values.province)?.cities ?? [], [values.province]);
  const locationOptions = [{ value: '', label: 'علاقہ ظاہر نہ کریں' }, ...LOCATION_OPTIONS.filter((option) => option.value !== 'all').map((option) => ({ value: option.value, label: option.label }))];
  const cityOptions = [{ value: '', label: 'شہر منتخب کریں' }, ...cities.map((city) => ({ value: city, label: city }))];

  return (
    <form className="space-y-xl" onSubmit={(event) => { event.preventDefault(); onSubmit(); }} noValidate>
      {headerContent}
      {errors.form && <InlineAlert variant="error" title="بات مکمل نہیں ہو سکی۔">{errors.form}</InlineAlert>}
      <fieldset className="space-y-lg rounded-lg border border-border bg-surface p-lg shadow-sm sm:p-xl">
        <legend className="px-sm font-urdu text-heading-3 font-semibold text-primary">بات کی جگہ</legend>
        <Select label="کون سے کمرے کی بات ہے؟" value={values.roomId} required error={errors.roomId} onChange={(event) => { onChange('roomId', event.target.value); onChange('subcategoryId', ''); }} options={GOSSIP_ROOMS.map((room) => ({ value: room.id, label: room.title }))} />
        <Select label="کس موضوع پر بات کرنی ہے؟" value={values.subcategoryId} error={errors.subcategoryId} onChange={(event) => onChange('subcategoryId', event.target.value)} options={[{ value: '', label: 'عام بات' }, ...selectedRoom.subcategories.map((subcategory) => ({ value: subcategory.id, label: subcategory.label }))]} />
      </fieldset>

      <fieldset className="rounded-lg border border-border bg-surface p-lg shadow-sm sm:p-xl">
        <ClassificationSelector value={values.classification} error={errors.classification} onChange={(value: UserPostClassification) => onChange('classification', value)} />
      </fieldset>

      <fieldset className="space-y-lg rounded-lg border border-border bg-surface p-lg shadow-sm sm:p-xl">
        <legend className="px-sm font-urdu text-heading-3 font-semibold text-primary">اپنی بات لکھیں</legend>
        <Input label="بات کا عنوان" placeholder="آخر ہوا کیا؟" value={values.title} onChange={(event) => onChange('title', event.target.value)} error={errors.title} maxLength={120} required />
        <p className="-mt-md text-end font-naskh text-caption text-subtle"><span dir="ltr">{values.title.length}/120</span></p>
        <Textarea label="پوری کہانی سنائیں" placeholder="ہوا کچھ یوں کہ..." value={values.content} onChange={(event) => onChange('content', event.target.value)} error={errors.content} maxLength={3000} showCharacterCount autoResize required />
        <ImageAttachment value={values.optionalImage} onChange={(value) => { setImageError(undefined); onChange('optionalImage', value); }} error={errors.optionalImage ?? imageError} onError={setImageError} />
      </fieldset>

      <fieldset className="space-y-lg rounded-lg border border-border bg-surface p-lg shadow-sm sm:p-xl">
        <legend className="px-sm font-urdu text-heading-3 font-semibold text-primary">اختیاری معلومات</legend>
        <Select label="یہ بات کہاں کی ہے؟" value={values.province} error={errors.province} onChange={(event) => { onChange('province', event.target.value); onChange('city', ''); }} options={locationOptions} />
        {values.province && <Select label="شہر" value={values.city} error={errors.city} onChange={(event) => onChange('city', event.target.value)} options={cityOptions} />}
        <Switch checked={values.anonymous} onChange={(event) => onChange('anonymous', event.target.checked)} label="گمنام رہیں" description="آپ کا نام پوسٹ پر ظاہر نہیں ہو گا۔ یہ صرف مقامی visual demonstration ہے۔" />
      </fieldset>

      <InlineAlert variant="information" title="بیٹھک کے آداب"><span>باتیں ضرور کریں، لیکن دوسروں کی عزت اور رازداری کا خیال رکھیں۔ </span><Link to={APP_PATHS.guidelines} className="font-semibold text-action-primary underline underline-offset-4">بیٹھک کے آداب</Link></InlineAlert>

      <div className="flex flex-wrap items-center gap-sm rounded-lg border border-border bg-surface p-lg shadow-sm">
        <Button type="submit">{mode === 'create' ? 'بات پھیلا دیں' : 'تبدیلیاں محفوظ کریں'}</Button>
        <Button type="button" variant="secondary" onClick={onPreview}>ذرا دیکھ لیں</Button>
        {onSaveDraft && <Button type="button" variant="outline" onClick={onSaveDraft}>بعد کے لیے محفوظ کریں</Button>}
        <Button type="button" variant="ghost" onClick={onCancel}>رہنے دیں</Button>
      </div>
    </form>
  );
}
