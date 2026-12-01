import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { AppFooter } from '@/components/layout/AppFooter';
import { AppHeader } from '@/components/layout/AppHeader';
import { DecorativeTopBorder } from '@/components/layout/DecorativeTopBorder';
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
    <div className="min-h-screen bg-page">
      <a href="#main-content" className="skip-link focus-ring z-50 rounded-md bg-action-secondary px-lg py-sm font-naskh text-body-small text-on-secondary">
        مرکزی مواد پر جائیں
      </a>
      <DecorativeTopBorder />
      <AppHeader onMenuOpen={() => setDrawer('menu')} />
      <div className={cn(
        'mx-auto grid max-w-[1440px] items-start gap-xl px-lg py-xl sm:px-xl lg:px-3xl lg:py-2xl',
        showSupportingSidebar
          ? (wideContent ? 'lg:grid-cols-[minmax(210px,240px)_minmax(0,1fr)] xl:grid-cols-[minmax(220px,240px)_minmax(0,1fr)_minmax(240px,280px)]' : 'lg:grid-cols-[minmax(200px,230px)_minmax(0,1fr)] xl:grid-cols-[minmax(220px,250px)_minmax(0,1fr)_minmax(240px,280px)]')
          : (wideContent ? 'lg:grid-cols-[minmax(210px,240px)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(200px,230px)_minmax(0,1fr)]'),
      )}>
        <NavigationSidebar />
        <MainContent><Outlet /></MainContent>
        {showSupportingSidebar && <SupportingSidebar />}
      </div>
      <AppFooter />
      <MobileNavigation onRoomsOpen={() => setDrawer('rooms')} />
      <RoomNavigationDrawer open={drawer === 'menu'} onClose={() => setDrawer(null)} showMainNavigation />
      <RoomNavigationDrawer open={drawer === 'rooms'} onClose={() => setDrawer(null)} />
    </div>
  );
}
