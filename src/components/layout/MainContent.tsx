import type { PropsWithChildren } from 'react';
import { useLocation } from 'react-router-dom';

export function MainContent({ children }: PropsWithChildren) {
  const location = useLocation();
  return (
    <main id="main-content" className="min-w-0 pb-24 lg:pb-2xl" tabIndex={-1}>
      <div key={location.pathname} className="route-content-transition">{children}</div>
    </main>
  );
}
