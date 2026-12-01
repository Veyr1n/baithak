import type { ReportReason } from '@/types';

export const REPORT_REASONS: ReadonlyArray<{ value: ReportReason; label: string }> = [
  { value: 'misinformation', label: 'غلط معلومات' },
  { value: 'inappropriate-language', label: 'نامناسب زبان' },
  { value: 'privacy-violation', label: 'کسی کی رازداری کی خلاف ورزی' },
  { value: 'harassment', label: 'ہراسانی' },
  { value: 'irrelevant', label: 'غیر متعلقہ مواد' },
  { value: 'other', label: 'کوئی اور وجہ' },
];
