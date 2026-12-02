import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { IconButton } from '@/components/ui/IconButton';
import { ProfileMenu } from '@/components/layout/ProfileMenu';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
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
    <header className="sticky top-0 z-30 bg-[#4e2a14] text-[#fff8eb] shadow-md">
      <div className="mx-auto flex min-h-[124px] max-w-[1440px] items-center justify-between gap-xl px-lg py-lg sm:px-xl lg:px-3xl">
        {/* Right side (RTL start): Brand Logo + Search Bar right beside it */}
        <div className="flex min-w-0 flex-1 items-center gap-xl lg:gap-2xl">
          <div className="flex shrink-0 items-center gap-md">
            <IconButton
              icon={<Menu aria-hidden="true" className="h-5 w-5 text-[#fff8eb]" />}
              aria-label="مینو کھولیں"
              tooltip="مینو"
              variant="outline"
              className="border-[#e0a83b]/50 bg-[#5c3319] text-[#fff8eb] hover:bg-[#6e3e20] lg:hidden"
              onClick={onMenuOpen}
            />
            <Link to={APP_PATHS.home} className="focus-ring group flex flex-col justify-center rounded-lg py-xs">
              <div className="flex items-center gap-md">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
                  <DecorativePattern
                    variant="chai-cup"
                    className="h-full w-full object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <span className="block font-urdu text-[34px] font-bold leading-[1.55] text-[#fff8eb] sm:text-[38px]">
                  بیٹھک
                </span>
              </div>
              <span className="mt-1 block font-urdu text-[16px] font-semibold leading-[1.6] text-[#ffd269] sm:text-[17px]">
                چائے ٹھنڈی، باتیں گرم
              </span>
            </Link>
          </div>

          {/* Search Pill right-aligned next to the logo */}
          <form className="hidden min-w-0 max-w-lg flex-1 lg:block" role="search" onSubmit={submitSearch}>
            <div className="relative flex items-center">
              <input
                type="search"
                dir="rtl"
                aria-label="تلاش"
                placeholder="تلاش"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="focus-ring h-12 w-full rounded-full border border-[#e6d8c5] bg-[#faf1e2] pe-6 ps-12 text-right font-naskh text-body font-medium leading-normal text-[#35251c] placeholder:text-[#7a6856] shadow-inner transition-colors focus:bg-white"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="تلاش صاف کریں"
                  onClick={() => setQuery('')}
                  className="absolute start-11 flex h-7 w-7 items-center justify-center rounded-full text-[#62442c] hover:bg-[#e6d8c5]/60"
                >
                  <X aria-hidden="true" className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="submit"
                aria-label="تلاش کریں"
                className="absolute start-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#35251c] transition-colors hover:bg-[#e6d8c5]/50"
              >
                <Search aria-hidden="true" className="h-5 w-5 stroke-[2.2]" />
              </button>
            </div>
          </form>
        </div>

        {/* Left side (RTL end): Compact Tea Balance Pill + Notifications + My Dera Button */}
        <div className="flex shrink-0 items-center justify-end gap-sm sm:gap-md">
          <TeaBalanceIndicator className="hidden md:inline-flex" />
          <div className="text-[#fff8eb] [&_button]:border-[#e0a83b]/50 [&_button]:bg-[#5c3319] [&_button]:text-[#fff8eb] [&_button:hover]:bg-[#6e3e20]">
            <NotificationIndicator />
          </div>
          <div className="hidden sm:block">
            <ProfileMenu />
          </div>
          <Link
            to={APP_PATHS.profile}
            className={cn('focus-ring rounded-full border-2 border-[#e0a83b] sm:hidden')}
            aria-label="میرا ڈیرہ"
          >
            <Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="sm" />
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <form className="px-lg pb-md lg:hidden" role="search" onSubmit={submitSearch}>
        <div className="relative flex items-center">
          <input
            type="search"
            dir="rtl"
            aria-label="تلاش کریں"
            placeholder="تلاش"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="focus-ring h-11 w-full rounded-full border border-[#e6d8c5] bg-[#faf1e2] pe-5 ps-11 text-right font-naskh text-body-small leading-normal text-[#35251c] placeholder:text-[#7a6856]"
          />
          <button
            type="submit"
            aria-label="تلاش کریں"
            className="absolute start-3.5 flex h-8 w-8 items-center justify-center rounded-full text-[#35251c]"
          >
            <Search aria-hidden="true" className="h-4 w-4 stroke-[2.2]" />
          </button>
        </div>
      </form>
    </header>
  );
}
