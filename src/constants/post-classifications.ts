import type { PostClassification } from '@/types';

export const POST_CLASSIFICATIONS: ReadonlyArray<{
  id: PostClassification;
  label: string;
  description: string;
}> = [
  {
    id: 'shugh',
    label: 'شغل',
    description: 'مزاحیہ یا فرضی مواد',
  },
  {
    id: 'afwah',
    label: 'افواہ',
    description: 'غیر مصدقہ گفتگو',
  },
  {
    id: 'pakki-khabar',
    label: 'پکی خبر',
    description: 'تصدیق شدہ معلومات',
  },
  {
    id: 'jhoot-nikli',
    label: 'جھوٹ نکلی',
    description: 'غلط ثابت ہونے والی بات',
  },
];
