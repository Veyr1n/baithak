import {
  Bookmark,
  BriefcaseBusiness,
  Building2,
  Clapperboard,
  GraduationCap,
  Heart,
  House,
  Shapes,
  UserRound,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const APP_PATHS = {
  home: '/',
  saved: '/saved',
  profile: '/profile',
  room: (roomId: string) => `/rooms/${roomId}`,
  post: (postId: string) => `/posts/${postId}`,
  user: (userId: string) => `/users/${userId}`,
  editPost: (postId: string) => `/posts/${postId}/edit`,
  create: '/create',
  search: '/search',
  trending: '/trending',
  wallet: '/wallet',
  leaderboard: '/leaderboard',
  notifications: '/notifications',
  settings: '/settings',
  welcome: '/welcome',
  about: '/about',
  guidelines: '/guidelines',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export interface NavigationItemDefinition {
  id: string;
  label: string;
  to: string;
  icon: LucideIcon;
  end?: boolean;
}

export const MAIN_NAVIGATION: NavigationItemDefinition[] = [
  { id: 'home', label: 'صحن', to: APP_PATHS.home, icon: House, end: true },
  { id: 'saved', label: 'محفوظ شدہ', to: APP_PATHS.saved, icon: Bookmark, end: true },
  { id: 'profile', label: 'میرا ڈیرہ', to: APP_PATHS.profile, icon: UserRound, end: true },
];

export const ROOM_ICON_MAP: Record<string, LucideIcon> = {
  neighbourhood: House,
  family: UsersRound,
  weddings: Heart,
  workplace: BriefcaseBusiness,
  education: GraduationCap,
  entertainment: Clapperboard,
  organizations: Building2,
  random: Shapes,
};

export const FOOTER_NAVIGATION: NavigationItemDefinition[] = [
  { id: 'about', label: 'ہماری بیٹھک', to: APP_PATHS.about, icon: House, end: true },
  { id: 'guidelines', label: 'بیٹھک کے آداب', to: APP_PATHS.guidelines, icon: Shapes, end: true },
  { id: 'contact', label: 'ہم سے رابطہ کریں', to: APP_PATHS.contact, icon: UserRound, end: true },
  { id: 'privacy', label: 'رازداری کی پالیسی', to: APP_PATHS.privacy, icon: Bookmark, end: true },
  { id: 'terms', label: 'قواعد و ضوابط', to: APP_PATHS.terms, icon: Shapes, end: true },
];
