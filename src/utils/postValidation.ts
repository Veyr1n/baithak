import { GOSSIP_ROOMS } from '@/constants/room-config';
import { isLocationValue } from '@/constants/locations';
import type { UserPostClassification } from '@/services/post.service';

export interface PostFormValues {
  title: string;
  content: string;
  roomId: string;
  subcategoryId: string;
  classification: UserPostClassification;
  province: string;
  city: string;
  optionalImage?: string;
  anonymous: boolean;
}

export type PostFormErrors = Partial<Record<keyof PostFormValues | 'form', string>>;

export const DEFAULT_POST_FORM_VALUES: PostFormValues = {
  title: '',
  content: '',
  roomId: 'neighbourhood',
  subcategoryId: '',
  classification: 'shugh',
  province: '',
  city: '',
  anonymous: false,
};

function meaningfulLength(value: string) {
  return value.trim().replace(/\s/g, '').length;
}

export function validatePostForm(values: PostFormValues): PostFormErrors {
  const errors: PostFormErrors = {};
  const title = values.title.trim();
  const content = values.content.trim();
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === values.roomId);

  if (!title) errors.title = 'براہ کرم بات کا عنوان لکھیں۔';
  else if (meaningfulLength(title) < 5) errors.title = 'عنوان بہت مختصر ہے۔';
  else if (title.length > 120) errors.title = 'عنوان بہت طویل ہے۔';

  if (!content) errors.content = 'براہ کرم پوری کہانی لکھیں۔';
  else if (meaningfulLength(content) < 10) errors.content = 'کہانی ذرا تفصیل سے سنائیں۔';
  else if (content.length > 3000) errors.content = 'کہانی بہت طویل ہے۔';

  if (!room) {
    errors.roomId = 'براہ کرم درست کمرہ منتخب کریں۔';
  } else if (values.subcategoryId && !room.subcategories.some((subcategory) => subcategory.id === values.subcategoryId)) {
    errors.subcategoryId = 'اس کمرے کے لیے یہ موضوع دستیاب نہیں۔';
  }

  if (!['shugh', 'afwah', 'pakki-khabar'].includes(values.classification)) {
    errors.classification = 'براہ کرم بات کی درست نوعیت منتخب کریں۔';
  }

  if (values.province && !isLocationValue(values.province)) {
    errors.province = 'براہ کرم درست علاقہ منتخب کریں۔';
  } else if (values.province && !values.city) {
    errors.city = 'براہ کرم شہر منتخب کریں یا علاقہ ظاہر نہ کریں۔';
  }

  return errors;
}

export function hasPostFormContent(values: Pick<PostFormValues, 'title' | 'content' | 'optionalImage'>) {
  return Boolean(values.title.trim() || values.content.trim() || values.optionalImage);
}
