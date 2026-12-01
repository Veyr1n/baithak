import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import type { User } from '@/types';
import { Avatar } from '@/components/ui/Avatar';

export function UserIdentity({ userId, user, anonymous = false, size = 'sm' }: { userId: string; user?: User; anonymous?: boolean; size?: 'sm' | 'md' }) {
  const { currentUserId, getUserById } = useBaithak();
  const resolvedUser = getUserById(userId) ?? user;
  const displayName = anonymous ? 'گمنام گپ باز' : resolvedUser?.displayName ?? 'گمنام گپ باز';
  const content = <><Avatar src={resolvedUser?.avatarReference} character={resolvedUser?.character} anonymous={anonymous} alt={displayName} size={size} /><span className="font-semibold text-secondary">{displayName}</span></>;
  if (anonymous || !resolvedUser) return <span className="inline-flex items-center gap-sm">{content}</span>;
  return <Link to={userId === currentUserId ? APP_PATHS.profile : APP_PATHS.user(userId)} className="focus-ring inline-flex items-center gap-sm rounded-sm hover:text-action-primary">{content}</Link>;
}
