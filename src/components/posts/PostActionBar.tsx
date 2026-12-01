import { Bookmark, MessageCircle, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import { usePostShare } from '@/hooks/usePostShare';
import { useToast } from '@/hooks/useToast';
import type { Post } from '@/types';
import { IconButton } from '@/components/ui/IconButton';
import { PostActionMenu } from '@/components/posts/PostActionMenu';
import { ReactionPicker } from '@/components/posts/ReactionPicker';
import { ReportPostDialog } from '@/components/posts/ReportPostDialog';
import { DeletePostDialog } from '@/components/posts/DeletePostDialog';
import { SharePostDialog } from '@/components/posts/SharePostDialog';
import { cn } from '@/utils/cn';

export interface PostActionBarProps {
  post: Post;
  className?: string;
}

export function PostActionBar({ post, className }: PostActionBarProps) {
  const {
    currentUserId,
    canDeletePost,
    deletePost,
    getPostInteraction,
    getDisplayedCommentCount,
    getReactionCounts,
    hidePost,
    savePost,
    setReaction,
    unhidePost,
    unsavePost,
  } = useBaithak();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { closeSharePreview, copyShareUrl, sharePost, sharePreview } = usePostShare();
  const [reportOpen, setReportOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const interaction = getPostInteraction(post.id);
  const isSaved = interaction.savedAt !== null;
  const isOwnPost = post.authorId === currentUserId;
  const canDelete = canDeletePost(post.id);

  const handleSave = () => {
    if (isSaved) {
      const removedSavedAt = interaction.savedAt;
      const persisted = unsavePost(post.id);
      if (!persisted) {
        showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
        return;
      }

      showToast({
        title: 'بات محفوظ شدہ فہرست سے ہٹا دی گئی۔',
        variant: 'success',
        action: {
          label: 'واپس لائیں',
          onClick: () => {
            if (savePost(post.id, removedSavedAt ?? undefined)) {
              showToast({ title: 'بات محفوظ ہو گئی!', variant: 'success' });
            } else {
              showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
            }
          },
        },
      });
      return;
    }

    if (savePost(post.id)) {
      showToast({ title: 'بات محفوظ ہو گئی!', variant: 'success' });
    } else {
      showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
    }
  };

  const handleDelete = () => {
    const persisted = deletePost(post.id);
    if (!persisted) {
      showToast({ title: 'بات واپس نہیں لی جا سکی، دوبارہ کوشش کریں۔', variant: 'error' });
      return;
    }

    setDeleteOpen(false);
    showToast({ title: 'بات واپس لے لی گئی۔', variant: 'success' });
    if (location.pathname === APP_PATHS.post(post.id)) {
      navigate(APP_PATHS.room(post.roomId));
    }
  };

  const handleHide = () => {
    if (!hidePost(post.id)) {
      showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
      return;
    }

    showToast({
      title: 'یہ بات چھپا دی گئی ہے۔',
      variant: 'success',
      action: {
        label: 'واپس دکھائیں',
        onClick: () => {
          if (unhidePost(post.id)) {
            showToast({ title: 'بات دوبارہ دکھا دی گئی ہے۔', variant: 'success' });
          } else {
            showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
          }
        },
      },
    });
  };

  return (
    <>
      <div className={cn('mt-lg flex flex-wrap items-center gap-md border-t border-border pt-lg', className)}>
        <Link to={APP_PATHS.post(post.id)} className="focus-ring inline-flex min-h-10 items-center gap-xs rounded-sm px-sm py-xs font-naskh text-body-small text-secondary hover:bg-muted">
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          <span dir="ltr">{getDisplayedCommentCount(post)}</span>
          <span>تبصرے</span>
        </Link>
        <ReactionPicker counts={getReactionCounts(post)} selected={interaction.reactionId} onSelect={(reaction) => setReaction(post.id, reaction)} />
        <IconButton
          icon={<Bookmark aria-hidden="true" className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />}
          aria-label={isSaved ? 'محفوظ شدہ' : 'محفوظ کریں'}
          tooltip={isSaved ? 'محفوظ شدہ' : 'محفوظ کریں'}
          size="small"
          variant={isSaved ? 'default' : 'subtle'}
          onClick={handleSave}
        />
        <IconButton
          icon={<Share2 aria-hidden="true" className="h-4 w-4" />}
          aria-label="بات آگے پہنچائیں"
          tooltip="بات آگے پہنچائیں"
          size="small"
          variant="subtle"
          onClick={() => void sharePost(post)}
        />
        <div className="ms-auto">
          <PostActionMenu
            postId={post.id}
            isOwnPost={isOwnPost}
            isSaved={isSaved}
            canDelete={canDelete}
            onSave={handleSave}
            onShare={() => void sharePost(post)}
            onHide={handleHide}
            onReport={() => setReportOpen(true)}
            onDelete={() => setDeleteOpen(true)}
          />
        </div>
      </div>
      <SharePostDialog preview={sharePreview} onClose={closeSharePreview} onCopy={() => void copyShareUrl()} />
      <ReportPostDialog open={reportOpen} postId={post.id} onClose={() => setReportOpen(false)} />
      <DeletePostDialog open={deleteOpen} onClose={() => setDeleteOpen(false)} onConfirm={handleDelete} />
    </>
  );
}
