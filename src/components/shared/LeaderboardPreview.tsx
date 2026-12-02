import { Crown, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { cn } from '@/utils/cn';
import { useBaithak } from '@/hooks/useBaithak';

export function LeaderboardPreview() {
  const { leaderboard } = useBaithak();
  const entries = leaderboard.slice(0, 5);
  return (
    <Card variant="elevated" as="section" className="overflow-hidden border border-[#b59779]/60">
      <CardHeader className="border-b border-[#3b1f0e] bg-[#4e2a14] px-lg py-md !text-[#fff8eb]">
        <div className="flex items-center gap-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e0a83b]/40 bg-[#5c3319] text-[#ffd269]">
            <Trophy aria-hidden="true" className="h-5 w-5" />
          </span>
          <CardTitle className="leading-relaxed !text-[#fff8eb]">ٹاپ گپ باز</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-lg">
        {entries.length === 0 ? (
          <EmptyState heading="ابھی کوئی گپ باز نہیں" description="بیٹھک کی پہلی بات کا انتظار ہے۔" />
        ) : (
          <ol className="space-y-md" aria-label="ٹاپ گپ باز">
            {entries.map((entry) => (
              <li key={entry.userId} className="flex items-center gap-sm">
                <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-caption font-bold', entry.rank === 1 && 'bg-action-secondary text-on-secondary', entry.rank === 2 && 'bg-muted text-secondary', entry.rank === 3 && 'bg-status-subtle-warning text-status-warning', entry.rank > 3 && 'text-subtle')} dir="ltr">
                  {entry.rank <= 3 ? <Crown aria-label={`درجہ ${entry.rank}`} className="h-4 w-4" /> : entry.rank}
                </span>
                <Avatar character={entry.character} alt={entry.displayName} size="sm" />
                <span className="min-w-0 flex-1 truncate font-naskh text-body-small font-semibold text-secondary">{entry.displayName}</span>
                <span className="shrink-0 font-naskh text-caption text-subtle"><span dir="ltr">{entry.reputationPoints}</span> پوائنٹس</span>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
      <CardFooter><Link to={APP_PATHS.leaderboard} className="focus-ring rounded-sm font-naskh text-body-small font-semibold text-action-primary hover:underline">تمام گپ باز دیکھیں</Link></CardFooter>
    </Card>
  );
}
