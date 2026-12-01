import { UserRound } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/utils/cn';
import type { BaithakCharacter } from '@/types';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
export type AvatarStatus = 'online' | 'away' | 'offline';

export const BAITHAK_CHARACTERS = [
  'چھوٹی آپا',
  'نیلا طوطا',
  'بڑا بزرگ',
  'چائے والا',
  'محلے کی خالہ',
  'خاموش جاسوس',
] as const satisfies readonly BaithakCharacter[];
export type { BaithakCharacter } from '@/types';

export interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  character?: BaithakCharacter;
  anonymous?: boolean;
  size?: AvatarSize;
  status?: AvatarStatus;
  className?: string;
}

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
  '2xl': 'h-24 w-24 text-xl',
  '3xl': 'h-[120px] w-[120px] text-2xl',
};

const characterClasses: Record<BaithakCharacter, string> = {
  'چھوٹی آپا': 'bg-status-subtle-warning text-status-warning',
  'نیلا طوطا': 'bg-[#dceaf0] text-[#2e6478]',
  'بڑا بزرگ': 'bg-muted text-secondary',
  'چائے والا': 'bg-[#f3dfd1] text-action-brand',
  'محلے کی خالہ': 'bg-status-subtle-error text-status-error',
  'خاموش جاسوس': 'bg-[#e6e0ef] text-[#665080]',
};

export function Avatar({
  src,
  alt,
  fallback,
  character,
  anonymous = false,
  size = 'md',
  status,
  className,
}: AvatarProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const label = alt ?? character ?? (anonymous ? 'گمنام صارف' : 'صارف');
  const initials = fallback ?? character?.slice(0, 2) ?? (anonymous ? '؟' : 'ب');

  return (
    <span className={cn('relative inline-flex shrink-0', sizeClasses[size], className)}>
      <span
        role="img"
        aria-label={label}
        className={cn(
          'flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-surface font-naskh font-semibold shadow-sm',
          character ? characterClasses[character] : 'bg-brand-brown text-on-brand',
        )}
      >
        {src && !imageFailed ? (
          <img src={src} alt="" className="h-full w-full object-cover" onError={() => setImageFailed(true)} />
        ) : anonymous ? (
          <UserRound aria-hidden="true" className="h-1/2 w-1/2" />
        ) : (
          initials
        )}
      </span>
      {status && (
        <span
          aria-label={status === 'online' ? 'آن لائن' : status === 'away' ? 'مصروف' : 'آف لائن'}
          className={cn(
            'absolute bottom-0 end-0 h-3 w-3 rounded-full border-2 border-surface',
            status === 'online' && 'bg-status-success',
            status === 'away' && 'bg-status-warning',
            status === 'offline' && 'bg-status-neutral',
          )}
        />
      )}
    </span>
  );
}
