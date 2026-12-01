import { ArrowDown, ArrowUp, Flag, MessageCircleReply, Pencil, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';

import type { Comment, User } from '@/types';
import { UserIdentity } from '@/components/shared/UserIdentity';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { ReportCommentDialog } from '@/components/posts/ReportCommentDialog';

export interface CommentThreadProps {
  comments: Comment[];
  users: User[];
  postId: string;
  onReply: (comment: Comment, displayName: string) => void;
}

type CommentSort = 'newest' | 'oldest' | 'top';

export function CommentThread({ comments, users, postId, onReply }: CommentThreadProps) {
  const { currentUserId, deleteComment, editComment, getCommentVote, getCommentVoteScore, getUserById, setCommentVote } = useBaithak();
  const { showToast } = useToast();
  const [sort, setSort] = useState<CommentSort>('newest');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [reportingId, setReportingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const usersById = new Map(users.map((user) => [user.id, user]));
  const sortedComments = useMemo(() => {
    const score = (comment: Comment) => getCommentVoteScore(comment.id);
    return [...comments].sort((first, second) => {
      if (sort === 'top' && score(second) !== score(first)) return score(second) - score(first);
      return sort === 'oldest' ? first.createdAt.localeCompare(second.createdAt) : second.createdAt.localeCompare(first.createdAt);
    });
  }, [comments, getCommentVoteScore, sort]);
  const topLevel = sortedComments.filter((comment) => !comment.parentId || !comments.some((candidate) => candidate.id === comment.parentId));

  if (comments.length === 0) return <p className="rounded-md border border-dashed border-border px-lg py-xl text-center font-naskh text-body-small text-subtle">ابھی کوئی مقامی تبصرہ نہیں، گفتگو کی پہلی چائے آپ شروع کریں۔</p>;

  const renderComment = (comment: Comment, depth = 0): JSX.Element => {
    const author = getUserById(comment.authorId) ?? usersById.get(comment.authorId);
    const displayName = comment.isDeleted ? 'حذف شدہ تبصرہ' : author?.displayName ?? 'گمنام گپ باز';
    const replies = sortedComments.filter((candidate) => candidate.parentId === comment.id);
    const isOwn = comment.authorId === currentUserId && !comment.isDeleted;
    const vote = getCommentVote(comment.id);
    return <div key={comment.id} className={depth > 0 ? 'ms-lg border-s-2 border-action-secondary ps-lg' : undefined}><article id={`comment-${comment.id}`} className="flex gap-md py-lg" aria-label={`${displayName} کا تبصرہ`}><div className="shrink-0">{comment.isDeleted ? <span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-subtle">×</span> : <UserIdentity userId={comment.authorId} user={author} size="sm" />}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-sm font-naskh text-caption text-subtle"><span className="font-semibold text-secondary">{displayName}</span>{!comment.isDeleted && <><span aria-hidden="true">·</span><time dateTime={comment.createdAt}>{formatRelativeTime(comment.createdAt)}</time>{comment.updatedAt && <span>(ترمیم شدہ)</span>}</>}</div>{editingId === comment.id ? <div className="mt-md space-y-sm"><Textarea label="تبصرہ بدلیں" value={editingText} onChange={(event) => setEditingText(event.target.value)} maxLength={500} showCharacterCount autoResize /><div className="flex flex-wrap gap-sm"><Button size="small" onClick={() => { const result = editComment(comment.id, editingText); if (result.success && result.persisted) { setEditingId(null); showToast({ title: 'تبصرہ بدل دیا گیا۔', variant: 'success' }); } else showToast({ title: 'تبصرہ محفوظ نہیں ہو سکا۔', variant: 'error' }); }}>محفوظ کریں</Button><Button size="small" variant="ghost" onClick={() => setEditingId(null)}>منسوخ کریں</Button></div></div> : <p className={`mt-xs whitespace-pre-line font-naskh text-body leading-loose ${comment.isDeleted ? 'italic text-subtle' : 'text-primary'}`}>{comment.isDeleted ? 'یہ تبصرہ حذف کر دیا گیا ہے۔' : comment.content}</p>}{!comment.isDeleted && <div className="mt-sm flex flex-wrap items-center gap-sm"><div className="inline-flex items-center rounded-full border border-border"><button type="button" className={`focus-ring flex h-8 w-8 items-center justify-center rounded-s-full ${vote === 1 ? 'bg-status-subtle-success text-status-success' : 'text-subtle hover:bg-muted'}`} aria-label="تبصرے کو پسند کریں" aria-pressed={vote === 1} onClick={() => setCommentVote(comment.id, 1)}><ArrowUp aria-hidden="true" className="h-4 w-4" /></button><span className="min-w-7 text-center font-mono text-caption" dir="ltr">{getCommentVoteScore(comment.id)}</span><button type="button" className={`focus-ring flex h-8 w-8 items-center justify-center rounded-e-full ${vote === -1 ? 'bg-status-subtle-error text-status-error' : 'text-subtle hover:bg-muted'}`} aria-label="تبصرے کو ناپسند کریں" aria-pressed={vote === -1} onClick={() => setCommentVote(comment.id, -1)}><ArrowDown aria-hidden="true" className="h-4 w-4" /></button></div>{depth === 0 && <Button variant="ghost" size="small" className="px-sm" startIcon={<MessageCircleReply aria-hidden="true" className="h-4 w-4" />} onClick={() => onReply(comment, displayName)}>جواب دیں</Button>}{isOwn && <><Button variant="ghost" size="small" className="px-sm" startIcon={<Pencil aria-hidden="true" className="h-4 w-4" />} onClick={() => { setEditingId(comment.id); setEditingText(comment.content); }}>ترمیم</Button><Button variant="ghost" size="small" className="px-sm text-status-error" startIcon={<Trash2 aria-hidden="true" className="h-4 w-4" />} onClick={() => setDeletingId(comment.id)}>حذف</Button></>}{!isOwn && <Button variant="ghost" size="small" className="px-sm" startIcon={<Flag aria-hidden="true" className="h-4 w-4" />} onClick={() => setReportingId(comment.id)}>رپورٹ</Button>}</div>}</div></article>{replies.length > 0 && <div>{replies.map((reply) => renderComment(reply, depth + 1))}</div>}<Dialog open={deletingId === comment.id} onClose={() => setDeletingId(null)} title="تبصرہ حذف کریں؟" description="اس کے جواب برقرار رہیں گے اور یہاں حذف شدہ تبصرے کی جگہ رہے گی۔" tone="destructive" footer={<><Button variant="ghost" onClick={() => setDeletingId(null)}>رہنے دیں</Button><Button variant="destructive" onClick={() => { const result = deleteComment(comment.id); setDeletingId(null); showToast({ title: result.success && result.persisted ? 'تبصرہ حذف کر دیا گیا۔' : 'تبصرہ حذف نہیں ہو سکا۔', variant: result.success && result.persisted ? 'success' : 'error' }); }}>حذف کریں</Button></>} /><ReportCommentDialog open={reportingId === comment.id} commentId={comment.id} postId={postId} onClose={() => setReportingId(null)} /></div>;
  };

  return <div><div className="mb-md flex items-center justify-between gap-md"><p className="font-naskh text-caption text-subtle">تبصروں کی ترتیب</p><Select aria-label="تبصروں کی ترتیب" value={sort} onChange={(event) => setSort(event.target.value as CommentSort)} options={[{ value: 'newest', label: 'نئے پہلے' }, { value: 'oldest', label: 'پرانے پہلے' }, { value: 'top', label: 'مقبول پہلے' }]} /></div><div className="divide-y divide-border">{topLevel.map((comment) => renderComment(comment))}</div></div>;
}
