import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { STORAGE_KEYS } from '@/constants/storage';
import type { Post } from '@/types';
import { useBaithak } from '@/hooks/useBaithak';
import { usePostEditor } from '@/hooks/usePostEditor';
import { normalizeDraft, type PostDraft } from '@/services/post.service';
import { storageService } from '@/services/storage.service';
import { hasPostFormContent, DEFAULT_POST_FORM_VALUES, type PostFormValues } from '@/utils/postValidation';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { PostEditorForm } from '@/components/posts/PostEditorForm';
import { PostFormPreview } from '@/components/posts/PostFormPreview';
import { DraftRestoreDialog } from '@/components/posts/DraftRestoreDialog';
import { UnsavedChangesDialog } from '@/components/posts/UnsavedChangesDialog';
import { Dialog } from '@/components/ui/Dialog';
import { PostPublishSuccess } from '@/pages/CreatePost/PostPublishSuccess';

function queryInitialValues(searchParams: URLSearchParams): PostFormValues {
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === searchParams.get('room')) ?? GOSSIP_ROOMS[0];
  const subcategory = room.subcategories.some((candidate) => candidate.id === searchParams.get('subcategory')) ? searchParams.get('subcategory') ?? '' : '';
  return { ...DEFAULT_POST_FORM_VALUES, roomId: room.id, subcategoryId: subcategory };
}

function makePostId(userId: string) {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
  return `post-local-${userId}-${Date.now()}-${random}`;
}

export default function CreatePostPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUserId, currentUser, createPost } = useBaithak();
  const { showToast } = useToast();
  const initialValues = useMemo(() => queryInitialValues(searchParams), [searchParams]);
  const editor = usePostEditor(initialValues);
  const [draft, setDraft] = useState<PostDraft | null>(() => normalizeDraft(storageService.read<unknown>(STORAGE_KEYS.postDrafts, null), currentUserId));
  const [draftOpen, setDraftOpen] = useState(Boolean(draft && hasPostFormContent(draft)));
  const [previewOpen, setPreviewOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const [published, setPublished] = useState<{ postId: string; persisted: boolean } | null>(null);
  const [publishError, setPublishError] = useState<string>();
  const publishingRef = useRef(false);

  useEffect(() => {
    if (!editor.isDirty || published) return undefined;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [editor.isDirty, published]);

  const saveDraft = () => {
    if (!hasPostFormContent(editor.values)) {
      showToast({ title: 'پہلے اپنی بات میں کچھ لکھیں۔', variant: 'error' });
      return false;
    }
    const nextDraft: PostDraft = { ...editor.values, userId: currentUserId, savedAt: new Date().toISOString() };
    const persisted = storageService.write(STORAGE_KEYS.postDrafts, nextDraft);
    setDraft(nextDraft);
    if (persisted) showToast({ title: 'آپ کی ادھوری بات محفوظ ہو گئی۔', variant: 'success' });
    else showToast({ title: 'ادھوری بات مستقل محفوظ نہیں ہو سکی۔', variant: 'error' });
    return persisted;
  };

  const validateAndPreview = () => {
    if (editor.validate()) setPreviewOpen(true);
  };

  const publish = () => {
    if (publishingRef.current) return;
    if (!editor.validate()) return;
    publishingRef.current = true;
    const values = editor.values;
    const post: Post = {
      id: makePostId(currentUserId),
      authorId: currentUserId,
      roomId: values.roomId,
      subcategoryId: values.subcategoryId || undefined,
      title: values.title.trim(),
      content: values.content.trim(),
      excerpt: values.content.trim().slice(0, 180),
      classification: values.classification,
      province: values.province,
      city: values.city,
      isTrending: false,
      isLocked: false,
      optionalImage: values.optionalImage,
      anonymous: values.anonymous,
      tags: [],
      createdAt: new Date().toISOString(),
      commentCount: 0,
      voteScore: 0,
      reactions: {},
    };
    const result = createPost(post);
    if (!result.success) {
      publishingRef.current = false;
      setPublishError('یہ بات محفوظ نہیں ہو سکی، براہ کرم دوبارہ کوشش کریں۔');
      return;
    }
    storageService.remove(STORAGE_KEYS.postDrafts);
    setDraft(null);
    setPreviewOpen(false);
    setPublishError(undefined);
    setPublished({ postId: post.id, persisted: result.persisted });
  };

  const leave = () => {
    if (editor.isDirty) setLeaveOpen(true);
    else navigate(APP_PATHS.home);
  };

  if (published) return <PostPublishSuccess postId={published.postId} persisted={published.persisted} />;

  return (
    <div className="space-y-xl">
      <div className="flex items-center justify-between gap-md"><Link to={APP_PATHS.home} className="focus-ring font-naskh text-body-small text-subtle hover:text-action-primary">صحن</Link><span className="font-naskh text-caption text-subtle">مقامی طور پر محفوظ</span></div>
      <Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-5 -top-5 h-28 w-28 opacity-35" /><div className="relative"><h1 className="font-urdu text-display-small font-bold text-primary">کچھ سنانا ہے؟</h1><p className="mt-sm font-urdu text-title-large font-semibold text-action-brand">چائے حاضر ہے، اب بات شروع کریں!</p><p className="mt-sm font-naskh text-body-small text-secondary">کوئی نئی خبر، دلچسپ قصہ یا مزاحیہ بات؟</p></div></Card>
      {draft && <Card variant="outlined" className="flex flex-wrap items-center justify-between gap-md p-lg"><div><p className="font-naskh text-body-small font-semibold text-primary">آپ کی ایک ادھوری بات موجود ہے۔</p><p className="mt-xs font-naskh text-caption text-subtle">محفوظ شدہ مسودہ اسی browser میں دستیاب ہے۔</p></div><Button size="small" onClick={() => setDraftOpen(true)}>بات مکمل کریں</Button></Card>}
      {publishError && <p className="font-naskh text-body-small text-status-error" role="alert">{publishError}</p>}
      <PostEditorForm values={editor.values} errors={editor.errors} mode="create" onChange={editor.updateField} onSubmit={publish} onPreview={validateAndPreview} onSaveDraft={saveDraft} onCancel={leave} />
      <DraftRestoreDialog open={draftOpen} onClose={() => setDraftOpen(false)} onRestore={() => { if (draft) editor.replaceValues({ ...draft, subcategoryId: draft.subcategoryId ?? '' }); setDraftOpen(false); }} onNew={() => { editor.replaceValues(initialValues); setDraftOpen(false); }} />
      <UnsavedChangesDialog open={leaveOpen} onClose={() => setLeaveOpen(false)} onSave={() => { if (saveDraft()) { setLeaveOpen(false); navigate(APP_PATHS.home); } }} onDiscard={() => { setLeaveOpen(false); navigate(APP_PATHS.home); }} />
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} title="اپنی بات کا پیش نظارہ" description="اشاعت سے پہلے ذرا دیکھ لیں۔" footer={<><Button variant="ghost" onClick={() => setPreviewOpen(false)}>کچھ تبدیلی کریں</Button><Button onClick={publish}>بات پھیلا دیں</Button></>}><PostFormPreview values={editor.values} displayName={currentUser.displayName} character={currentUser.character ?? 'چھوٹی آپا'} /></Dialog>
    </div>
  );
}
