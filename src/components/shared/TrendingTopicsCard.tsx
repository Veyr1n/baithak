import { Flame, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMemo } from 'react';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import { rankTrendingPosts } from '@/services/trending.service';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';

export function TrendingTopicsCard() {
  const { availablePosts, getDisplayedCommentCount, getDisplayedVoteScore, isHidden } = useBaithak();
  const topics = useMemo(() => rankTrendingPosts(availablePosts.filter((post) => !isHidden(post.id)), { period: 'all', roomId: 'all' }, getDisplayedVoteScore, getDisplayedCommentCount).slice(0, 5), [availablePosts, getDisplayedCommentCount, getDisplayedVoteScore, isHidden]);

  return (
    <Card variant="elevated" as="section">
      <CardHeader>
        <div className="flex items-center gap-sm"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-status-subtle-warning text-status-warning"><Flame aria-hidden="true" className="h-5 w-5" /></span><CardTitle>گرما گرم موضوعات</CardTitle></div>
      </CardHeader>
      <CardContent>
        {topics.length === 0 ? (
          <EmptyState heading="ابھی کوئی گرم موضوع نہیں" description="چائے کے بعد شاید کوئی نئی بات نکل آئے۔" />
        ) : (
          <ol className="space-y-sm" aria-label="گرما گرم موضوعات">
            {topics.map((topic, index) => (
              <li key={topic.id}>
                <Link
                  to={APP_PATHS.post(topic.id)}
                  className="focus-ring flex w-full items-center gap-sm rounded-md px-sm py-sm text-start hover:bg-muted"
                >
                  <span className="w-5 shrink-0 text-center font-mono text-caption text-subtle" dir="ltr">{index + 1}</span>
                  <span className="min-w-0 flex-1"><span className="block truncate font-naskh text-body-small font-semibold text-secondary">{topic.title}</span><span className="mt-0.5 block font-naskh text-caption text-subtle"><span dir="ltr">{getDisplayedCommentCount(topic)}</span> گفتگو</span></span>
                  {index < 3 && <TrendingUp aria-label="رجحان بڑھ رہا ہے" className="h-4 w-4 shrink-0 text-status-success" />}
                </Link>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
      <CardFooter><Link to={APP_PATHS.trending} className="focus-ring rounded-sm font-naskh text-body-small font-semibold text-action-primary hover:underline">تمام موضوعات دیکھیں</Link></CardFooter>
    </Card>
  );
}
