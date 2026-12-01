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
  const accessibleLabel = `${displayedBalance} پیالیوں کا حساب`;

  return (
    <Link
      to={APP_PATHS.wallet}
      className={cn('focus-ring inline-flex min-h-11 items-center gap-sm rounded-full border border-border bg-surface px-md py-xs text-secondary transition-colors hover:border-focus hover:bg-muted', compact && 'px-sm', className)}
      aria-label={accessibleLabel}
    >
      <DecorativePattern variant="chai-cup" className="h-8 w-9 shrink-0 object-contain" />
      <span className="font-naskh text-body-small font-semibold" dir="rtl">
        <span dir="ltr">{displayedBalance}</span> پیالیاں
      </span>
    </Link>
  );
}
