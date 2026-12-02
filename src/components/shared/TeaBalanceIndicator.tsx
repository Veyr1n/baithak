import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { cn } from '@/utils/cn';
import { useBaithak } from '@/hooks/useBaithak';

export interface TeaBalanceIndicatorProps {
  balance?: number;
  compact?: boolean;
  className?: string;
}

export function TeaBalanceIndicator({ balance, compact = false, className }: TeaBalanceIndicatorProps) {
  const { teaBalance } = useBaithak();
  const displayedBalance = balance ?? teaBalance;
  const accessibleLabel = `${displayedBalance} پیالیاں`;

  return (
    <Link
      to={APP_PATHS.wallet}
      className={cn(
        'focus-ring inline-flex h-11 items-center justify-center gap-sm rounded-full border border-[#e09d1b] bg-[#f7b731] px-lg text-[#3b1f0e] shadow-sm transition-colors hover:bg-[#ffca4b]',
        compact && 'px-md',
        className
      )}
      aria-label={accessibleLabel}
    >
      <DecorativePattern variant="chai-cup" className="h-7 w-8 shrink-0 object-contain" />
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-naskh text-body-small font-bold leading-normal" dir="rtl">
        <span dir="ltr" className="font-sans font-extrabold leading-none">{displayedBalance}</span>
        <span>پیالیاں</span>
      </span>
    </Link>
  );
}
