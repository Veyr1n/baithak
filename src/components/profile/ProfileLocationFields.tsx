import { LOCATION_OPTIONS } from '@/constants/locations';
import { Select } from '@/components/ui/Select';

export function ProfileLocationFields({ province, city, onProvinceChange, onCityChange, provinceError, cityError }: { province: string | null; city: string | null; onProvinceChange: (value: string) => void; onCityChange: (value: string) => void; provinceError?: string; cityError?: string }) {
  const cities = LOCATION_OPTIONS.find((option) => option.value === province)?.cities ?? [];
  return <div className="grid gap-md sm:grid-cols-2"><Select label="صوبہ" value={province ?? ''} error={provinceError} onChange={(event) => onProvinceChange(event.target.value)} options={[{ value: '', label: 'علاقہ ظاہر نہ کریں' }, ...LOCATION_OPTIONS.filter((option) => option.value !== 'all').map((option) => ({ value: option.value, label: option.label }))]} /><Select label="شہر" value={city ?? ''} error={cityError} disabled={!province} onChange={(event) => onCityChange(event.target.value)} options={[{ value: '', label: province ? 'شہر منتخب کریں' : 'پہلے صوبہ منتخب کریں' }, ...cities.map((item) => ({ value: item, label: item }))]} /></div>;
}
