import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { Input } from '@/components/ui/Input';
import { ProfileMenu } from '@/components/layout/ProfileMenu';
import { NotificationIndicator } from '@/components/shared/NotificationIndicator';
import { TeaBalanceIndicator } from '@/components/shared/TeaBalanceIndicator';
import { cn } from '@/utils/cn';
import { useBaithak } from '@/hooks/useBaithak';

export interface AppHeaderProps {
  onMenuOpen?: () => void;
}

export function AppHeader({ onMenuOpen }: AppHeaderProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useBaithak();

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return;
    }
    navigate(`${APP_PATHS.search}?q=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-page shadow-sm">
      <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center gap-md px-lg py-md sm:px-xl lg:px-3xl">
        <div className="order-1 flex min-w-0 flex-1 items-center gap-md lg:flex-[0_0_240px]">
          <IconButton icon={<Menu aria-hidden="true" className="h-5 w-5" />} aria-label="مینو کھولیں" tooltip="مینو" variant="outline" className="lg:hidden" onClick={onMenuOpen} />
          <Link to={APP_PATHS.home} className="focus-ring flex min-w-0 items-center gap-sm rounded-md">
            <span className="hidden h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted sm:flex"><Avatar anonymous size="sm" /></span>
            <span className="min-w-0">
              <span className="block truncate font-urdu text-heading-3 font-semibold text-brand-brown">بیٹھک</span>
              <span className="hidden truncate font-naskh text-caption text-subtle sm:block">چائے ٹھنڈی، باتیں گرم</span>
            </span>
          </Link>
        </div>

        <form className="order-3 hidden min-w-0 flex-1 lg:order-2 lg:block" role="search" onSubmit={submitSearch}>
          <Input
            aria-label="کس کی بات ڈھونڈ رہے ہیں؟"
            placeholder="کس کی بات ڈھونڈ رہے ہیں؟"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            startIcon={<Search className="h-5 w-5" />}
            endIcon={query ? <IconButton icon={<X aria-hidden="true" className="h-4 w-4" />} aria-label="تلاش صاف کریں" size="small" variant="subtle" onClick={() => setQuery('')} /> : undefined}
            endIconInteractive={Boolean(query)}
          />
        </form>

        <div className="order-2 flex shrink-0 items-center justify-end gap-xs lg:order-3 lg:flex-[0_0_240px] lg:gap-sm">
          <TeaBalanceIndicator compact className="hidden sm:inline-flex" />
          <NotificationIndicator />
          <div className="hidden sm:block"><ProfileMenu /></div>
          <Link to={APP_PATHS.profile} className={cn('focus-ring rounded-full sm:hidden')} aria-label="میرا ڈیرہ"><Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="sm" /></Link>
        </div>
      </div>
      <form className="px-lg pb-md lg:hidden" role="search" onSubmit={submitSearch}>
        <Input aria-label="تلاش کریں" placeholder="تلاش کریں" value={query} onChange={(event) => setQuery(event.target.value)} startIcon={<Search className="h-5 w-5" />} />
      </form>
    </header>
  );
}
