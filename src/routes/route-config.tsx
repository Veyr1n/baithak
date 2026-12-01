import { lazy, Suspense, type ReactNode } from 'react';
import type { RouteObject } from 'react-router-dom';

import { AppLayout } from '@/components/layout/AppLayout';

const DesignSystemPage = lazy(() => import('@/pages/DesignSystem/DesignSystemPage'));
const HomePage = lazy(() => import('@/pages/Home/HomePage'));
const RoomPage = lazy(() => import('@/pages/Room/RoomPage'));
const PostDetailPage = lazy(() => import('@/pages/PostDetail/PostDetailPage'));
const CreatePostPage = lazy(() => import('@/pages/CreatePost/CreatePostPage'));
const EditPostPage = lazy(() => import('@/pages/EditPost/EditPostPage'));
const SavedPage = lazy(() => import('@/pages/Saved/SavedPage'));
const SearchPage = lazy(() => import('@/pages/Search/SearchPage'));
const TrendingPage = lazy(() => import('@/pages/Trending/TrendingPage'));
const ProfilePage = lazy(() => import('@/pages/Profile/ProfilePage'));
const PublicProfilePage = lazy(() =>
  import('@/pages/Profile/ProfilePage').then((module) => ({ default: module.PublicProfilePage })),
);
const WelcomePage = lazy(() => import('@/pages/Welcome/WelcomePage'));
const WalletPage = lazy(() => import('@/pages/Wallet/WalletPage'));
const LeaderboardPage = lazy(() => import('@/pages/Leaderboard/LeaderboardPage'));
const NotificationsPage = lazy(() => import('@/pages/Notifications/NotificationsPage'));
const SettingsPage = lazy(() => import('@/pages/Settings/SettingsPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'));
const AboutPage = lazy(() =>
  import('@/pages/Supporting/SupportingPages').then((module) => ({ default: module.AboutPage })),
);
const GuidelinesPage = lazy(() =>
  import('@/pages/Supporting/SupportingPages').then((module) => ({ default: module.GuidelinesPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/Supporting/SupportingPages').then((module) => ({ default: module.ContactPage })),
);
const PrivacyPage = lazy(() =>
  import('@/pages/Supporting/SupportingPages').then((module) => ({ default: module.PrivacyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/Supporting/SupportingPages').then((module) => ({ default: module.TermsPage })),
);

function routeLoading() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center px-6 py-16 text-center">
      <p className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 text-sm font-semibold text-[var(--color-text-muted)] shadow-[var(--shadow-soft)]">
        بیٹھک تیار ہو رہی ہے…
      </p>
    </div>
  );
}

function routeElement(element: ReactNode) {
  return <Suspense fallback={routeLoading()}>{element}</Suspense>;
}

export const routeLabels = {
  home: 'صحن',
  saved: 'محفوظ شدہ',
  profile: 'میرا ڈیرہ',
  room: 'کمرے',
  postDetail: 'پوری کہانی',
  createPost: 'کچھ سنانا ہے؟',
  editPost: 'بات میں تبدیلی کریں',
  search: 'تلاش',
  trending: 'گرما گرم موضوعات',
  wallet: 'پیالیوں کا حساب',
  leaderboard: 'ٹاپ گپ باز',
  notifications: 'اطلاعات',
  settings: 'ترتیبات',
  welcome: 'بیٹھک میں خوش آمدید',
  about: 'ہماری بیٹھک',
  guidelines: 'بیٹھک کے آداب',
  contact: 'ہم سے رابطہ کریں',
  privacy: 'رازداری کی پالیسی',
  terms: 'قواعد و ضوابط',
  notFound: 'یہ راستہ نہیں ملا',
} as const;

const developmentRoutes: RouteObject[] = import.meta.env.DEV
  ? [{ path: '/design-system', element: routeElement(<DesignSystemPage />) }]
  : [];

const websiteRoutes: RouteObject[] = [
  { index: true, element: routeElement(<HomePage />) },
  { path: 'saved', element: routeElement(<SavedPage />) },
  { path: 'profile', element: routeElement(<ProfilePage />) },
  { path: 'users/:userId', element: routeElement(<PublicProfilePage />) },
  { path: 'rooms/:roomId', element: routeElement(<RoomPage />) },
  { path: 'posts/:postId/edit', element: routeElement(<EditPostPage />) },
  { path: 'posts/:postId', element: routeElement(<PostDetailPage />) },
  { path: 'create', element: routeElement(<CreatePostPage />) },
  { path: 'search', element: routeElement(<SearchPage />) },
  { path: 'trending', element: routeElement(<TrendingPage />) },
  { path: 'wallet', element: routeElement(<WalletPage />) },
  { path: 'leaderboard', element: routeElement(<LeaderboardPage />) },
  { path: 'notifications', element: routeElement(<NotificationsPage />) },
  { path: 'settings', element: routeElement(<SettingsPage />) },
  { path: 'about', element: routeElement(<AboutPage />) },
  { path: 'guidelines', element: routeElement(<GuidelinesPage />) },
  { path: 'contact', element: routeElement(<ContactPage />) },
  { path: 'privacy', element: routeElement(<PrivacyPage />) },
  { path: 'terms', element: routeElement(<TermsPage />) },
  { path: '*', element: routeElement(<NotFoundPage />) },
];

export const appRoutes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: websiteRoutes,
  },
  { path: 'welcome', element: routeElement(<WelcomePage />) },
  ...developmentRoutes,
];
