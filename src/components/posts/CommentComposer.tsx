import { useState } from 'react';
import type { FormEvent } from 'react';

import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export interface CommentComposerProps {
  postId: string;
  parentId?: string;
  replyToName?: string;
  onCancel?: () => void;
}

export function CommentComposer({ postId, parentId, replyToName, onCancel }: CommentComposerProps) {
  const { addComment } = useBaithak();
  const { showToast } = useToast();
  const [content, setContent] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = addComment(postId, content, parentId);
    if (!result) {
      showToast({ title: 'تبصرہ لکھ کر دوبارہ کوشش کریں۔', variant: 'error' });
      return;
    }

    setContent('');
    showToast({
      title: parentId ? 'آپ کا جواب گفتگو میں شامل ہو گیا۔' : 'آپ کی بات گفتگو میں شامل ہو گئی۔',
      variant: 'success',
      description: result.persisted ? undefined : 'یہ بات صرف اسی session میں محفوظ رہے گی۔',
    });
    onCancel?.();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-border bg-background-muted p-lg">
      {replyToName && <p className="mb-sm font-naskh text-body-small text-subtle">{replyToName} کو جواب</p>}
      <Textarea
        label={parentId ? 'اپنا جواب لکھیں' : 'اپنی بات لکھیں'}
        placeholder="اس گفتگو میں کچھ شامل کریں..."
        value={content}
        onChange={(event) => setContent(event.target.value)}
        maxLength={500}
        showCharacterCount
        autoResize
        required
      />
      <div className="mt-md flex flex-wrap items-center gap-sm">
        <Button type="submit" disabled={!content.trim()}>{parentId ? 'جواب شامل کریں' : 'تبصرہ شامل کریں'}</Button>
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>منسوخ کریں</Button>}
      </div>
    </form>
  );
}
