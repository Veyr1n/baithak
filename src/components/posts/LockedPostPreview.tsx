import { LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import type { Post, Room, User } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PostActionBar } from '@/components/posts/PostActionBar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { UnlockPostDialog } from '@/components/posts/UnlockPostDialog';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { UserIdentity } from '@/components/shared/UserIdentity';

export interface LockedPostPreviewProps {
  post: Post;
  author?: User;
  room?: Room;
}

export function LockedPostPreview({ post, author, room }: LockedPostPreviewProps) {
  const navigate = useNavigate();
  const { isUnlocked, teaBalance, getUserById, unlockPost } = useBaithak();
  const { showToast } = useToast();
  const resolvedAuthor = getUserById(post.authorId) ?? author;
  const [unlockOpen, setUnlockOpen] = useState(false);
  const authorName = post.anonymous ? 'گمنام گپ باز' : resolvedAuthor?.displayName ?? 'گمنام گپ باز';
  const unlockCost = post.unlockCost ?? 2;

  if (isUnlocked(post.id)) {
    return (
      <Card as="article" variant="elevated" className="relative overflow-hidden p-lg sm:p-xl" aria-labelledby={`${post.id}-title`}>
        <div className="flex gap-lg"><div className="hidden shrink-0 sm:block"><Avatar src={resolvedAuthor?.avatarReference} character={resolvedAuthor?.character} anonymous={post.anonymous} alt={authorName} size="md" /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-sm font-naskh text-caption text-subtle"><UserIdentity userId={post.authorId} user={resolvedAuthor} anonymous={post.anonymous} /><span aria-hidden="true">·</span><span>{room?.title ?? 'متفرق'}</span><span aria-hidden="true">·</span><span>{formatRelativeTime(post.createdAt)}</span></div><div className="mt-md flex flex-wrap gap-xs"><StatusBadge kind={post.classification} /><StatusBadge kind="new" label="کھلی ہوئی" /></div><h2 id={`${post.id}-title`} className="mt-md font-urdu text-heading-3 font-semibold text-primary">{post.title}</h2><p className="mt-lg whitespace-pre-line font-naskh text-body leading-loose text-secondary">{post.content}</p><PostActionBar post={post} /></div></div>
      </Card>
    );
  }

  return (
    <Card as="article" variant="highlighted" className="relative overflow-hidden p-lg sm:p-xl" aria-labelledby={`${post.id}-title`}>
      <DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-5 -top-5 h-28 w-28 opacity-30" />
      <div className="relative flex gap-lg">
        <div className="hidden shrink-0 sm:block"><Avatar src={resolvedAuthor?.avatarReference} character={resolvedAuthor?.character} anonymous={post.anonymous} alt={authorName} size="md" /></div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-sm font-naskh text-caption text-subtle">
            <UserIdentity userId={post.authorId} user={resolvedAuthor} anonymous={post.anonymous} /><span aria-hidden="true">·</span><span>{room?.title ?? 'متفرق'}</span><span aria-hidden="true">·</span><span>{post.city || 'علاقہ ظاہر نہیں'}</span><span aria-hidden="true">·</span><span>{formatRelativeTime(post.createdAt)}</span>
          </div>
          <div className="mt-md flex flex-wrap gap-xs"><StatusBadge kind="locked" /><StatusBadge kind={post.classification} />{post.isEdited && <StatusBadge kind="new" label="ترمیم شدہ" />}{post.isTrending && <StatusBadge kind="trending" />}</div>
          <h2 id={`${post.id}-title`} className="mt-md font-urdu text-heading-3 font-semibold text-primary"><button type="button" className="focus-ring rounded-sm text-start hover:text-action-primary" onClick={() => navigate(APP_PATHS.post(post.id))}>{post.title}</button></h2>
          <div className="mt-lg rounded-md border border-action-secondary bg-background-muted px-lg py-lg text-center">
            <LockKeyhole aria-hidden="true" className="mx-auto h-7 w-7 text-action-brand" />
            <p className="mt-sm font-urdu text-title-large font-semibold text-primary">اندر کی بات ہے!</p>
            <p className="mt-xs font-naskh text-body-small text-secondary">یہ خاص کہانی دو پیالیوں کے بدلے پڑھیں۔</p>
            <Button variant="secondary" size="small" className="mt-lg" startIcon={<LockKeyhole aria-hidden="true" className="h-4 w-4" />} onClick={() => setUnlockOpen(true)}>{unlockCost} پیالیوں سے کھولیں</Button>
            <p className="mt-sm font-naskh text-caption text-subtle">یہ صرف عارضی preview ہے، پیالیاں خرچ نہیں ہوں گی۔</p>
          </div>
          <PostActionBar post={post} />
        </div>
      </div>
      <UnlockPostDialog open={unlockOpen} unlockCost={unlockCost} teaBalance={teaBalance} onClose={() => setUnlockOpen(false)} onConfirm={() => { const result = unlockPost(post.id); if (result.success) { setUnlockOpen(false); showToast({ title: 'اندر کی بات کھل گئی!', variant: 'success', description: 'اب چائے کے ساتھ پوری کہانی کا مزہ لیں۔' }); } else if (result.reason === 'insufficient') { showToast({ title: 'پیالیاں کم ہیں!', variant: 'warning' }); } else if (result.reason === 'persistence') { showToast({ title: 'پیالیوں کا حساب محفوظ نہیں ہو سکا۔', variant: 'error' }); } }} />
    </Card>
  );
}
