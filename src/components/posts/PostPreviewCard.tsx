import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { useBaithak } from '@/hooks/useBaithak';
import type { Post, User } from '@/types';
import { Card } from '@/components/ui/Card';
import { PostActionBar } from '@/components/posts/PostActionBar';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { VoteControl } from '@/components/shared/VoteControl';
import { LockedPostPreview } from '@/components/posts/LockedPostPreview';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { UserIdentity } from '@/components/shared/UserIdentity';

export interface PostPreviewCardProps {
  post: Post;
  author?: User;
  savedAt?: string;
}

export function PostPreviewCard({ post, author, savedAt }: PostPreviewCardProps) {
  const { getDisplayedVoteScore, getPostInteraction, getUserById, setVote } = useBaithak();
  const resolvedAuthor = getUserById(post.authorId) ?? author;
  const room = GOSSIP_ROOMS.find((item) => item.id === post.roomId);

  if (post.isLocked) {
    return <LockedPostPreview post={post} author={resolvedAuthor} room={room} />;
  }

  const interaction = getPostInteraction(post.id);
  const selectedVote = interaction.vote === 1 ? 'up' : interaction.vote === -1 ? 'down' : null;
  const voteCount = getDisplayedVoteScore(post);
  const handleVote = (selection: 'up' | 'down') => setVote(post.id, selection === 'up' ? 1 : -1);

  return (
    <Card as="article" variant="elevated" className="p-lg sm:p-xl" aria-labelledby={`${post.id}-title`}>
      <div className="flex gap-lg">
        <div className="hidden shrink-0 sm:block">
          <VoteControl count={voteCount} selected={selectedVote} onVote={handleVote} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-sm font-naskh text-caption text-subtle">
            <UserIdentity userId={post.authorId} user={resolvedAuthor} anonymous={post.anonymous} /><span aria-hidden="true">·</span><span>{room?.title ?? 'متفرق'}</span><span aria-hidden="true">·</span><span>{post.city || 'علاقہ ظاہر نہیں'}</span><span aria-hidden="true">·</span><span>{formatRelativeTime(post.createdAt)}</span>{savedAt && <><span aria-hidden="true">·</span><span>محفوظ {formatRelativeTime(savedAt)}</span></>}
          </div>
          <div className="mt-md flex flex-wrap gap-xs"><StatusBadge kind={post.classification} />{post.isEdited && <StatusBadge kind="new" label="ترمیم شدہ" />}{post.isTrending && <StatusBadge kind="trending" />}{post.isLocked && <StatusBadge kind="locked" />}</div>
          <h2 id={`${post.id}-title`} className="mt-md font-urdu text-heading-3 font-semibold text-primary"><Link to={APP_PATHS.post(post.id)} className="focus-ring rounded-sm hover:text-action-primary">{post.title}</Link></h2>
          <p className="mt-sm font-naskh text-body leading-loose text-secondary">{post.excerpt ?? post.content}</p>
          {post.optionalImage && <img src={post.optionalImage} alt="" className="mt-lg max-h-64 w-full rounded-md object-cover" />}
          {post.classification === 'jhoot-nikli' && <p className="mt-md rounded-sm bg-status-subtle-error px-md py-sm font-naskh text-body-small text-status-error">یہ بات درست ثابت نہیں ہوئی۔</p>}
          <div className="mt-lg sm:hidden"><VoteControl count={voteCount} selected={selectedVote} orientation="horizontal" onVote={handleVote} /></div>
          <PostActionBar post={post} />
        </div>
      </div>
    </Card>
  );
}
