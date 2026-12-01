import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import { usePostEditor } from '@/hooks/usePostEditor';
import { editableFieldsFromPost } from '@/services/post.service';
import type { PostFormValues } from '@/utils/postValidation';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { PostEditorForm } from '@/components/posts/PostEditorForm';
import { PostFormPreview } from '@/components/posts/PostFormPreview';
import { UnsavedChangesDialog } from '@/components/posts/UnsavedChangesDialog';
import { Dialog } from '@/components/ui/Dialog';
import PlaceholderPage from '@/components/shared/PlaceholderPage';

export default function EditPostPage() {
  const { postId } = useParams<{ postId: string }>();
  const { availablePosts, canEditPost } = useBaithak();
  const post = availablePosts.find((candidate) => candidate.id === postId);

  if (!post) return <PlaceholderPage title="یہ بات کہیں کھو گئی ہے۔" description="یہ بات حذف ہو چکی ہے یا اس browser میں دستیاب نہیں۔" />;
  if (!canEditPost(post.id)) return <OwnershipBlockedPage />;
  return <EditPostContent post={post} />;
}

function OwnershipBlockedPage() {
  const navigate = useNavigate();
  return <Card className="mx-auto flex min-h-[420px] max-w-2xl flex-col items-center justify-center px-xl py-3xl text-center"><h1 className="font-urdu text-heading-1 font-bold text-primary">یہ بات آپ کی نہیں ہے</h1><p className="mt-md font-naskh text-body leading-loose text-secondary">اس لیے آپ اسے تبدیل نہیں کر سکتے۔</p><Button className="mt-xl" onClick={() => navigate(APP_PATHS.home)}>صحن میں واپس جائیں</Button></Card>;
}

function EditPostContent({ post }: { post: import('@/types').Post }) {
  const navigate = useNavigate();
  const { currentUser, updatePost } = useBaithak();
  const { showToast } = useToast();
  const fields = editableFieldsFromPost(post);
  const initialValues: PostFormValues = { ...fields, subcategoryId: fields.subcategoryId ?? '' };
  const editor = usePostEditor(initialValues);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  useEffect(() => {
    if (!editor.isDirty) return undefined;
    const handleBeforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [editor.isDirty]);

  const saveChanges = () => {
    if (!editor.validate()) return false;
    const result = updatePost(post.id, editor.values);
    if (!result.success) {
      showToast({ title: 'یہ بات تبدیل نہیں ہو سکی۔', variant: 'error' });
      return false;
    }
    showToast({ title: result.persisted ? 'آپ کی بات میں تبدیلی محفوظ ہو گئی۔' : 'تبدیلی اسی session میں محفوظ ہوئی۔', variant: result.persisted ? 'success' : 'warning' });
    navigate(APP_PATHS.post(post.id));
    return true;
  };

  const leave = () => {
    if (editor.isDirty) setLeaveOpen(true);
    else navigate(APP_PATHS.post(post.id));
  };

  return (
    <div className="space-y-xl">
      <Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-5 -top-5 h-28 w-28 opacity-35" /><div className="relative"><h1 className="font-urdu text-display-small font-bold text-primary">بات میں تبدیلی کریں</h1><p className="mt-sm font-naskh text-body-small text-secondary">اپنی بات بہتر کریں، اصل گفتگو اور interactions اپنی جگہ رہیں گے۔</p></div></Card>
      {post.isEdited && <p className="font-naskh text-body-small text-subtle">یہ بات پہلے ہی ترمیم شدہ ہے۔</p>}
      <PostEditorForm values={editor.values} errors={editor.errors} mode="edit" onChange={editor.updateField} onSubmit={saveChanges} onPreview={() => { if (editor.validate()) setPreviewOpen(true); }} onCancel={leave} />
      <UnsavedChangesDialog open={leaveOpen} onClose={() => setLeaveOpen(false)} onSave={() => { if (saveChanges()) setLeaveOpen(false); }} onDiscard={() => { setLeaveOpen(false); navigate(APP_PATHS.post(post.id)); }} />
      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} title="تبدیلی کا پیش نظارہ" description="محفوظ کرنے سے پہلے ذرا دیکھ لیں۔" footer={<><Button variant="ghost" onClick={() => setPreviewOpen(false)}>کچھ تبدیلی کریں</Button><Button onClick={saveChanges}>تبدیلیاں محفوظ کریں</Button></>}><PostFormPreview values={editor.values} displayName={currentUser.displayName} character={currentUser.character ?? 'چھوٹی آپا'} /></Dialog>
    </div>
  );
}
