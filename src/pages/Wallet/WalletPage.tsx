import { CalendarCheck, Check, ChevronLeft, Coins, LockKeyhole, Sparkles, WalletCards } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { REWARDS } from '@/constants/rewards';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { localDateInPakistan } from '@/services/wallet.service';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';
import { InlineAlert } from '@/components/ui/InlineAlert';

type TransactionFilter = 'all' | 'credit' | 'debit';

export default function WalletPage() {
  const { availablePosts, claimDailyCheckin, earnedTea, spentTea, teaBalance, teaTransactions, wallet, getAchievementProgress } = useBaithak();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<TransactionFilter>('all');
  const todayClaim = `daily-checkin:${wallet.userId}:${localDateInPakistan()}`;
  const checkedIn = wallet.rewardClaims.includes(todayClaim);
  const transactions = useMemo(
    () =>
      [...teaTransactions]
        .filter((transaction) => filter === 'all' || transaction.type === filter)
        .sort((first, second) => second.createdAt.localeCompare(first.createdAt)),
    [filter, teaTransactions],
  );
  const unlockablePosts = availablePosts.filter((post) => post.isLocked && !wallet.unlockedPostIds.includes(post.id)).slice(0, 3);

  const claimDaily = () => {
    const result = claimDailyCheckin();
    if (result.success) showToast({ title: 'آج کی پیالی مل گئی!', variant: 'success' });
    else if (result.alreadyClaimed) showToast({ title: 'آج کی پیالی پہلے ہی مل چکی ہے۔', variant: 'information' });
    else showToast({ title: 'پیالی محفوظ نہیں ہو سکی۔', variant: 'error' });
  };

  return (
    <div className="space-y-xl">
      <section className="grid gap-lg lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)]" aria-label="چائے کا بیلنس">
        <Card variant="highlighted" className="relative overflow-hidden !bg-[#4e2a14] p-xl text-[#fff8eb] sm:p-2xl">
          <Coins aria-hidden="true" className="absolute end-xl top-xl h-7 w-7 text-[#f7b731]" />
          <p className="font-naskh text-body-small text-[#fff8eb]/85">آپ کی کل پیالیاں</p>
          <p className="mt-md font-urdu text-display-small font-bold text-[#fff8eb]" dir="rtl">
            <span dir="ltr" className="font-sans font-extrabold">{teaBalance}</span> پیالیاں
          </p>
          <div className="mt-xl grid grid-cols-2 gap-md border-t border-[#fff8eb]/20 pt-lg">
            <div>
              <p className="font-naskh text-caption text-[#fff8eb]/75">کمائی گئی پیالیاں</p>
              <p className="mt-xs font-naskh text-heading-3 font-semibold text-[#ffd269]" dir="ltr">{earnedTea}</p>
            </div>
            <div>
              <p className="font-naskh text-caption text-[#fff8eb]/75">خرچ کی گئی پیالیاں</p>
              <p className="mt-xs font-naskh text-heading-3 font-semibold text-[#fff8eb]" dir="ltr">{spentTea}</p>
            </div>
          </div>
        </Card>
        <DailyCheckIn checkedIn={checkedIn} onClaim={claimDaily} />
      </section>

      <EarnTeaCups wallet={wallet} getAchievementProgress={getAchievementProgress} />

      <section className="grid gap-lg lg:grid-cols-2">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>اندر کی کہانیاں</CardTitle>
            <p className="font-naskh text-body-small text-subtle">چائے کے ساتھ بند باتیں کھولیں۔</p>
          </CardHeader>
          <CardContent>
            {unlockablePosts.length === 0 ? (
              <EmptyState heading="سب کہانیاں کھل چکی ہیں۔" description="اب محفل کی کھلی باتیں سنیں۔" />
            ) : (
              <div className="space-y-sm">
                {unlockablePosts.map((post) => (
                  <Link key={post.id} to={APP_PATHS.post(post.id)} className="focus-ring flex items-center gap-md rounded-md border border-border p-md hover:bg-muted">
                    <LockKeyhole aria-hidden="true" className="h-5 w-5 shrink-0 text-action-brand" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-urdu text-title-large font-semibold text-primary">{post.title}</span>
                      <span className="mt-xs block font-naskh text-caption text-subtle">{post.unlockCost ?? 2} پیالیوں سے کھولیں</span>
                    </span>
                    <ChevronLeft aria-hidden="true" className="h-5 w-5 shrink-0 text-subtle" />
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        <TeaTransactionHistory filter={filter} onFilterChange={setFilter} transactions={transactions} />
      </section>

      <InlineAlert variant="information" title="مقامی چائے کا حساب">
        یہ پیالیاں صرف بیٹھک کے مقامی تجربے کے لیے ہیں۔ یہ رقم، cryptocurrency یا کسی مالی اثاثے کے طور پر قابلِ استعمال نہیں۔
      </InlineAlert>
    </div>
  );
}

function DailyCheckIn({ checkedIn, onClaim }: { checkedIn: boolean; onClaim: () => void }) {
  return (
    <Card variant="outlined" className="flex flex-col justify-between gap-lg p-xl">
      <div className="flex items-start gap-md">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-status-subtle-success text-status-success">
          <CalendarCheck aria-hidden="true" className="h-6 w-6" />
        </span>
        <div>
          <h2 className="font-urdu text-heading-3 font-semibold text-primary">روزانہ حاضری</h2>
          <p className="mt-xs font-naskh text-body-small text-subtle">آج کی چائے ہماری طرف سے!</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-md">
        <span className="font-naskh text-body font-semibold text-action-primary">+1 پیالی</span>
        <Button
          variant={checkedIn ? 'outline' : 'secondary'}
          disabled={checkedIn}
          onClick={onClaim}
          startIcon={checkedIn ? <Check aria-hidden="true" className="h-4 w-4" /> : undefined}
        >
          {checkedIn ? 'آج کی پیالی مل گئی!' : 'اپنی پیالی حاصل کریں'}
        </Button>
      </div>
    </Card>
  );
}

function EarnTeaCups({ wallet, getAchievementProgress }: { wallet: ReturnType<typeof useBaithak>['wallet']; getAchievementProgress: (id: string) => number }) {
  const claims = wallet.rewardClaims;
  const items = [
    { id: 'first-post', title: 'پہلی بات سنائیں', description: 'ایک اہل بات شائع کریں۔', reward: REWARDS.firstPost.amount, done: claims.includes(`first-post:${wallet.userId}`), to: APP_PATHS.create },
    { id: 'first-comment', title: 'پہلا تبصرہ کریں', description: 'گفتگو میں اپنی رائے شامل کریں۔', reward: REWARDS.firstComment.amount, done: claims.includes(`first-comment:${wallet.userId}`), to: APP_PATHS.home },
    { id: 'profile-completed', title: 'اپنی پہچان مکمل کریں', description: 'اپنا نام اور کردار منتخب کریں۔', reward: REWARDS.profileCompleted.amount, done: claims.includes(`profile-completed:${wallet.userId}`), to: APP_PATHS.profile },
    { id: 'daily-checkin', title: 'روزانہ حاضری لگائیں', description: 'ہر مقامی دن ایک پیالی حاصل کریں۔', reward: REWARDS.dailyCheckin.amount, done: claims.includes(`daily-checkin:${wallet.userId}:${localDateInPakistan()}`), to: APP_PATHS.wallet },
    { id: 'achievement', title: 'نیا تمغہ حاصل کریں', description: `${getAchievementProgress('first-post')} / 1 پہلی گپ کی پیش رفت۔`, reward: REWARDS.achievement.amount, done: false, to: `${APP_PATHS.profile}?tab=achievements` },
  ];
  return (
    <Card variant="elevated">
      <CardHeader>
        <div className="flex items-center gap-sm">
          <Sparkles aria-hidden="true" className="h-5 w-5 text-action-brand" />
          <CardTitle>پیالیاں کیسے کمائیں؟</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-sm md:grid-cols-2">
          {items.map((item) => (
            <Link key={item.id} to={item.to} className="focus-ring flex items-center gap-md rounded-md border border-border p-md hover:bg-muted">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-status-subtle-warning text-status-warning">
                <Coins aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-naskh text-body-small font-semibold text-primary">{item.title}</span>
                <span className="mt-xs block font-naskh text-caption text-subtle">{item.done ? 'انعام وصول ہو چکا ہے۔' : item.description}</span>
              </span>
              <span className="shrink-0 font-naskh text-body-small font-semibold text-action-primary" dir="ltr">{item.done ? '✓' : `+${item.reward}`}</span>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TeaTransactionHistory({ filter, onFilterChange, transactions }: { filter: TransactionFilter; onFilterChange: (filter: TransactionFilter) => void; transactions: ReturnType<typeof useBaithak>['teaTransactions'] }) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>پیالیوں کی آمد و خرچ</CardTitle>
        <div className="flex flex-wrap gap-sm" role="group" aria-label="ٹرانزیکشن فلٹر">
          <FilterChip selected={filter === 'all'} onClick={() => onFilterChange('all')}>تمام</FilterChip>
          <FilterChip selected={filter === 'credit'} onClick={() => onFilterChange('credit')}>کمائی گئی</FilterChip>
          <FilterChip selected={filter === 'debit'} onClick={() => onFilterChange('debit')}>خرچ کی گئی</FilterChip>
        </div>
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <EmptyState heading="ابھی پیالیوں کا کوئی حساب نہیں۔" description="اہل سرگرمی کے بعد یہاں آپ کا حساب دکھائی دے گا۔" />
        ) : (
          <div className="divide-y divide-border">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center gap-md py-md">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${transaction.type === 'credit' ? 'bg-status-subtle-success text-status-success' : 'bg-status-subtle-error text-status-error'}`}>
                  <WalletCards aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-naskh text-body-small font-semibold text-primary">{transaction.reason}</p>
                  <time dateTime={transaction.createdAt} className="font-naskh text-caption text-subtle">
                    {new Intl.DateTimeFormat('ur-PK', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(transaction.createdAt))}
                  </time>
                </div>
                <span className={`font-naskh text-body font-bold ${transaction.type === 'credit' ? 'text-status-success' : 'text-status-error'}`} dir="ltr">
                  {transaction.type === 'credit' ? '+' : '−'}{transaction.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
