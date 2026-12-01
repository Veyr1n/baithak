import { useCallback, useState } from 'react';

import { APP_PATHS } from '@/constants/navigation';
import type { Post } from '@/types';
import { useToast } from '@/hooks/useToast';

export interface SharePreview {
  title: string;
  url: string;
}

type ShareNavigator = Navigator & {
  share?: (data: ShareData) => Promise<void>;
};

export function usePostShare() {
  const { showToast } = useToast();
  const [sharePreview, setSharePreview] = useState<SharePreview | null>(null);

  const getSharePreview = useCallback((post: Post): SharePreview => ({
    title: post.title,
    url: `${window.location.origin}${APP_PATHS.post(post.id)}`,
  }), []);

  const sharePost = useCallback(async (post: Post) => {
    const preview = getSharePreview(post);
    const shareNavigator = navigator as ShareNavigator;

    if (typeof shareNavigator.share === 'function') {
      try {
        await shareNavigator.share({
          title: preview.title,
          text: `${preview.title} — بیٹھک`,
          url: preview.url,
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }

        showToast({ title: 'کچھ گڑبڑ ہو گئی، دوبارہ کوشش کریں۔', variant: 'error' });
      }
      return;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        setSharePreview(preview);
        return;
      }

      await navigator.clipboard.writeText(preview.url);
      showToast({ title: 'بات کا لنک نقل ہو گیا!', variant: 'success' });
    } catch {
      showToast({ title: 'لنک نقل نہیں ہو سکا۔', variant: 'error' });
      setSharePreview(preview);
    }
  }, [getSharePreview, showToast]);

  const copyShareUrl = useCallback(async () => {
    if (!sharePreview) {
      return false;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard is unavailable.');
      }
      await navigator.clipboard.writeText(sharePreview.url);
      showToast({ title: 'بات کا لنک نقل ہو گیا!', variant: 'success' });
      setSharePreview(null);
      return true;
    } catch {
      showToast({ title: 'لنک نقل نہیں ہو سکا۔', variant: 'error' });
      return false;
    }
  }, [sharePreview, showToast]);

  return {
    sharePreview,
    sharePost,
    copyShareUrl,
    closeSharePreview: () => setSharePreview(null),
  };
}
