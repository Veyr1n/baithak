import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { AppFooter } from '@/components/layout/AppFooter';
import { AppHeader } from '@/components/layout/AppHeader';
import { MainContent } from '@/components/layout/MainContent';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { NavigationSidebar } from '@/components/layout/NavigationSidebar';
import { RoomNavigationDrawer } from '@/components/layout/RoomNavigationDrawer';
import { SupportingSidebar } from '@/components/layout/SupportingSidebar';
import { cn } from '@/utils/cn';

export interface AppLayoutProps {
  showSupportingSidebar?: boolean;
  wideContent?: boolean;
}

export function AppLayout({ showSupportingSidebar = true, wideContent = false }: AppLayoutProps) {
  const [drawer, setDrawer] = useState<'menu' | 'rooms' | null>(null);
  const location = useLocation();

  useEffect(() => {
    setDrawer(null);
  }, [location.pathname, location.search]);

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <a href="#main-content" className="skip-link focus-ring z-50 rounded-md bg-action-secondary px-lg py-sm font-naskh text-body-small text-on-secondary">
        مرکزی مواد پر جائیں
      </a>
      <AppHeader onMenuOpen={() => setDrawer('menu')} />
      <div
        className={cn(
          'mx-auto grid w-full max-w-[1440px] flex-1 items-stretch gap-xl px-lg py-xl sm:px-xl lg:py-0 lg:pe-xl lg:ps-0',
          showSupportingSidebar
            ? (wideContent
                ? 'lg:grid-cols-[215px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_minmax(240px,270px)]'
                : 'lg:grid-cols-[215px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_minmax(240px,270px)]')
            : 'lg:grid-cols-[215px_minmax(0,1fr)]',
        )}
      >
        <NavigationSidebar />
        <div className="min-w-0 lg:py-xl">
          <MainContent><Outlet /></MainContent>
        </div>
        {showSupportingSidebar && (
          <div className="min-w-0 lg:py-xl">
            <SupportingSidebar />
          </div>
        )}
      </div>
      <AppFooter />
      <MobileNavigation onRoomsOpen={() => setDrawer('rooms')} />
      <RoomNavigationDrawer open={drawer === 'menu'} onClose={() => setDrawer(null)} showMainNavigation />
      <RoomNavigationDrawer open={drawer === 'rooms'} onClose={() => setDrawer(null)} />
    </div>
  );
}
