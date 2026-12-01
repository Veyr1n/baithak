export interface LocationOption {
  value: string;
  label: string;
  cities: string[];
}

export const LOCATION_OPTIONS: LocationOption[] = [
  { value: 'all', label: 'پورا پاکستان', cities: [] },
  { value: 'punjab', label: 'پنجاب', cities: ['لاہور', 'راولپنڈی', 'فیصل آباد', 'ملتان', 'گوجرانوالہ'] },
  { value: 'sindh', label: 'سندھ', cities: ['کراچی', 'حیدرآباد'] },
  { value: 'khyber-pakhtunkhwa', label: 'خیبر پختونخوا', cities: ['پشاور'] },
  { value: 'balochistan', label: 'بلوچستان', cities: ['کوئٹہ'] },
  { value: 'islamabad', label: 'اسلام آباد', cities: ['اسلام آباد'] },
  { value: 'gilgit-baltistan', label: 'گلگت بلتستان', cities: ['گلگت'] },
  { value: 'azad-kashmir', label: 'آزاد کشمیر', cities: ['مظفرآباد'] },
];

export function isLocationValue(value: string | null): value is string {
  return LOCATION_OPTIONS.some((option) => option.value === value);
}
