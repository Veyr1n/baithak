import { Link } from 'react-router-dom';

import { APP_PATHS, FOOTER_NAVIGATION } from '@/constants/navigation';
import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-brown text-on-brand">
      <DecorativePattern variant="section-divider" className="absolute inset-x-0 top-0 h-12 w-full bg-brand-brown object-contain opacity-80" />
      <div className="relative mx-auto grid max-w-[1440px] gap-2xl px-lg pb-3xl pt-5xl sm:px-xl lg:grid-cols-[1fr_2fr] lg:px-3xl">
        <div>
          <Link to={APP_PATHS.home} className="focus-ring inline-block rounded-md">
            <span className="block font-urdu text-heading-1 font-semibold">بیٹھک</span>
            <span className="mt-sm block font-naskh text-body-small text-on-brand opacity-90">چائے ٹھنڈی، باتیں گرم</span>
          </Link>
        </div>
        <nav aria-label="مددگار روابط" className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
          {FOOTER_NAVIGATION.map((item) => <Link key={item.id} to={item.to} className="focus-ring rounded-sm py-xs font-naskh text-body-small text-on-brand hover:text-action-secondary hover:underline">{item.label}</Link>)}
        </nav>
        <div className="lg:col-span-2">
          <p className="max-w-3xl font-naskh text-body-small leading-loose text-on-brand opacity-90">یہ بیٹھک صرف تفریح، مزاح اور دوستانہ گفتگو کے لیے ہے۔ دوسروں کی رازداری اور عزت کا خیال رکھیں۔</p>
          <p className="mt-xl border-t border-on-brand pt-lg font-naskh text-caption text-on-brand opacity-75" dir="ltr">© {currentYear} Baithak</p>
        </div>
      </div>
    </footer>
  );
}
