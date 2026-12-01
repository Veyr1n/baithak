import { useMemo, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { seedUsers } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import type { Comment } from '@/types';
import { Card, CardContent } from '@/components/ui/Card';
import { LockedPostPreview } from '@/components/posts/LockedPostPreview';
import { PostActionBar } from '@/components/posts/PostActionBar';
import { CommentComposer } from '@/components/posts/CommentComposer';
import { CommentThread } from '@/components/posts/CommentThread';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { VoteControl } from '@/components/shared/VoteControl';
import PlaceholderPage from '@/components/shared/PlaceholderPage';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { UserIdentity } from '@/components/shared/UserIdentity';
import { PollCard } from '@/components/posts/PollCard';
import { RelatedStories } from '@/components/posts/RelatedStories';

export default function PostDetailPage() {
  const { postId } = useParams<{ postId: string }>();
  const { availablePosts } = useBaithak();
  const post = availablePosts.find((candidate) => candidate.id === postId);

  if (!post) {
    return <PlaceholderPage title="یہ بات نہیں ملی" description="یہ بات شاید بیٹھک سے رخصت ہو چکی ہے۔" />;
  }

  return <PostDetailContent post={post} />;
}

function PostDetailContent({ post }: { post: import('@/types').Post }) {
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === post.roomId);
  const { getComments, getDisplayedCommentCount, getDisplayedVoteScore, getPostInteraction, getUserById, setVote } = useBaithak();
  const author = getUserById(post.authorId) ?? seedUsers.find((candidate) => candidate.id === post.authorId);
  const [replyTo, setReplyTo] = useState<{ comment: Comment; displayName: string } | null>(null);
  const comments = getComments(post.id);
  const interaction = getPostInteraction(post.id);
  const selectedVote = interaction.vote === 1 ? 'up' : interaction.vote === -1 ? 'down' : null;
  const detailCommentCount = getDisplayedCommentCount(post);
  const breadcrumbTitle = room?.title ?? 'متفرق';
  const subcategoryLabel = room?.subcategories.find((subcategory) => subcategory.id === post.subcategoryId)?.label;

  const discussionLabel = useMemo(() => `${detailCommentCount} تبصرے`, [detailCommentCount]);

  return (
    <div className="space-y-xl">
      <nav aria-label="صفحہ راستہ" className="font-naskh text-body-small text-subtle">
        <ol className="flex flex-wrap items-center gap-xs">
          <li><Link to={APP_PATHS.home} className="focus-ring rounded-sm hover:text-action-primary">صحن</Link></li>
          <li aria-hidden="true"><ChevronLeft className="h-4 w-4" /></li>
          <li><Link to={APP_PATHS.room(post.roomId)} className="focus-ring rounded-sm hover:text-action-primary">{breadcrumbTitle}</Link></li>
          <li aria-hidden="true"><ChevronLeft className="h-4 w-4" /></li>
          <li aria-current="page" className="font-semibold text-secondary">پوری بات</li>
        </ol>
      </nav>

      {post.isLocked ? (
        <>
          <h1 className="sr-only">{post.title}</h1>
          <LockedPostPreview post={post} author={author} room={room} />
        </>
      ) : (
        <Card as="article" variant="elevated" className="p-lg sm:p-xl" aria-labelledby={`${post.id}-detail-title`}>
          <div className="flex gap-lg">
            <div className="hidden shrink-0 sm:block"><VoteControl count={getDisplayedVoteScore(post)} selected={selectedVote} onVote={(selection) => setVote(post.id, selection === 'up' ? 1 : -1)} /></div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-sm font-naskh text-caption text-subtle"><UserIdentity userId={post.authorId} user={author} anonymous={post.anonymous} /><span aria-hidden="true">·</span><span>{breadcrumbTitle}</span>{subcategoryLabel && <><span aria-hidden="true">·</span><span>{subcategoryLabel}</span></>}<span aria-hidden="true">·</span><span>{post.city || 'علاقہ ظاہر نہیں'}</span><span aria-hidden="true">·</span><time dateTime={post.createdAt}>{formatRelativeTime(post.createdAt)}</time></div>
              <div className="mt-md flex flex-wrap gap-xs"><StatusBadge kind={post.classification} />{post.isEdited && <StatusBadge kind="new" label="ترمیم شدہ" />}{post.isTrending && <StatusBadge kind="trending" />}</div>
              <h1 id={`${post.id}-detail-title`} className="mt-md font-urdu text-display-small font-bold leading-tight text-primary">{post.title}</h1>
              <p className="mt-xl whitespace-pre-line font-naskh text-body leading-loose text-secondary">{post.content}</p>
              {post.optionalImage && <img src={post.optionalImage} alt="" className="mt-lg max-h-96 w-full rounded-md object-cover" />}
              {post.classification === 'jhoot-nikli' && <p className="mt-lg rounded-sm bg-status-subtle-error px-md py-sm font-naskh text-body-small text-status-error">یہ بات درست ثابت نہیں ہوئی۔</p>}
              <div className="mt-lg sm:hidden"><VoteControl count={getDisplayedVoteScore(post)} selected={selectedVote} orientation="horizontal" onVote={(selection) => setVote(post.id, selection === 'up' ? 1 : -1)} /></div>
              <PostActionBar post={post} />
            </div>
          </div>
        </Card>
      )}

      {post.poll && <PollCard post={post} />}

      <Card as="section" id="comments" variant="elevated" aria-labelledby="discussion-title">
        <CardContent>
          <div className="flex flex-wrap items-end justify-between gap-md">
            <div><p className="font-naskh text-caption text-action-brand">بات آگے بڑھائیں</p><h2 id="discussion-title" className="mt-xs font-urdu text-heading-2 font-semibold text-primary">گفتگو میں شامل ہوں</h2></div>
            <span className="font-naskh text-body-small text-subtle">{discussionLabel}</span>
          </div>
          <div className="mt-lg"><CommentThread comments={comments} users={seedUsers} postId={post.id} onReply={(comment, displayName) => setReplyTo({ comment, displayName })} /></div>
          <div className="mt-xl"><CommentComposer postId={post.id} parentId={replyTo?.comment.id} replyToName={replyTo?.displayName} onCancel={replyTo ? () => setReplyTo(null) : undefined} /></div>
        </CardContent>
      </Card>
      <RelatedStories post={post} />
    </div>
  );
}
