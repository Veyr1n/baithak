import { BarChart3, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import type { Post } from '@/types';

export function PollCard({ post }: { post: Post }) {
  const { getPollResults, getPollVote, votePoll } = useBaithak();
  const { showToast } = useToast();
  const [showResults, setShowResults] = useState(Boolean(post.poll && getPollVote(post.poll.id)));

  if (!post.poll) return null;

  const selected = getPollVote(post.poll.id)?.optionId;
  const results = getPollResults(post);
  const submit = (optionId: string) => {
    const result = votePoll(post, optionId);
    if (result.alreadyVoted) return;
    if (result.success) {
      setShowResults(true);
      showToast({ title: 'آپ کی رائے محفوظ ہو گئی۔', variant: 'success' });
    } else {
      showToast({ title: 'رائے محفوظ نہیں ہو سکی۔', variant: 'error' });
    }
  };

  return (
    <Card variant="outlined" className="mt-xl overflow-hidden">
      <div className="border-b border-border bg-background-muted px-lg py-md">
        <div className="flex items-center gap-sm">
          <BarChart3 aria-hidden="true" className="h-5 w-5 text-action-brand" />
          <h2 className="font-urdu text-heading-3 font-semibold text-primary">محفل کی رائے</h2>
        </div>
        <p className="mt-sm font-urdu text-title-large font-semibold text-primary">{post.poll.question}</p>
      </div>
      <div className="space-y-md p-lg">
        {post.poll.options.map((option) => {
          const result = results[option.id] ?? { votes: 0, percentage: 0 };
          return (
            <div key={option.id} className="space-y-xs">
              <button
                type="button"
                aria-pressed={selected === option.id}
                className={`focus-ring flex min-h-11 w-full items-center gap-sm rounded-md border px-md py-sm text-start font-naskh text-body-small transition-colors ${selected === option.id ? 'border-action-primary bg-status-subtle-success text-primary' : 'border-border bg-surface hover:bg-muted'}`}
                onClick={() => submit(option.id)}
              >
                <span className="min-w-0 flex-1">{option.label}</span>
                {selected === option.id && <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-status-success" />}
                {showResults && <span className="shrink-0 font-mono text-caption text-subtle" dir="ltr">{result.percentage}%</span>}
              </button>
              {showResults && <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-action-primary" style={{ width: `${result.percentage}%` }} /></div>}
            </div>
          );
        })}
        <div className="flex flex-wrap items-center justify-between gap-md pt-sm">
          <p className="font-naskh text-caption text-subtle">یہ رائے opinions ہیں، factual claims کی تصدیق نہیں۔</p>
          <Button variant="ghost" size="small" onClick={() => setShowResults((current) => !current)}>
            {showResults ? 'اختیارات چھپائیں' : 'نتائج دیکھیں'}
          </Button>
        </div>
      </div>
    </Card>
  );
}
