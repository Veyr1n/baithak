import { useEffect, useState } from 'react';

import type { Achievement } from '@/types';
import { Dialog } from '@/components/ui/Dialog';
import { ProgressBar } from '@/components/gamification/ProgressBar';

export interface AchievementDialogProps {
  achievement: Achievement | null;
  progress: number;
  earnedAt?: string;
  onClose: () => void;
}

export function AchievementDialog({ achievement, progress, earnedAt, onClose }: AchievementDialogProps) {
  const [open, setOpen] = useState(Boolean(achievement));
  useEffect(() => setOpen(Boolean(achievement)), [achievement]);
  if (!achievement) return null;
  const completed = progress >= achievement.target;
  return <Dialog open={open} onClose={() => { setOpen(false); onClose(); }} title={achievement.title} description={achievement.description} footer={<button type="button" className="focus-ring rounded-sm font-naskh text-body-small text-action-primary" onClick={onClose}>بند کریں</button>}><div className="flex flex-col items-center gap-lg text-center"><img src="/illustrations/achievements/medal.svg" alt="" className="h-28 w-28" /><ProgressBar value={Math.min(progress, achievement.target)} max={achievement.target} label={`${Math.min(progress, achievement.target)} / ${achievement.target}`} /><p className="font-naskh text-body-small text-secondary">انعام: <span dir="ltr">{achievement.rewardAmount}</span> پیالیاں</p>{completed && earnedAt && <time dateTime={earnedAt} className="font-naskh text-caption text-subtle">حاصل کرنے کی تاریخ: {new Intl.DateTimeFormat('ur-PK', { dateStyle: 'medium' }).format(new Date(earnedAt))}</time>}</div></Dialog>;
}
