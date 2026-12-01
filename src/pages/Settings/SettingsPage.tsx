import { Download, Eye, FileText, History, LockKeyhole, RotateCcw, Settings as SettingsIcon, UserRound, WalletCards } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { clearSearchHistory } from '@/services/search-history.service';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Switch } from '@/components/ui/Switch';
import { EditProfileDialog } from '@/components/profile/EditProfileDialog';

const notificationOptions = [
  { id: 'tea', label: 'پیالیوں کی اطلاعات', description: 'روزانہ پیالی، انعام اور کہانی کھلنے کی اطلاع۔' },
  { id: 'achievements', label: 'تمغوں کی اطلاعات', description: 'نئے تمغے اور پیش رفت کی اطلاع۔' },
  { id: 'posts', label: 'میری باتوں کی اطلاعات', description: 'بات، تبصرے اور رپورٹ کی مقامی اطلاع۔' },
  { id: 'identity', label: 'پہچان کی اطلاعات', description: 'پروفائل اور بیٹھک میں شمولیت کی اطلاع۔' },
] as const;

export default function SettingsPage() {
  const { currentUserId, exportLocalData, hiddenPosts, preferences, resetLocalData, unhidePost, updatePreferences } = useBaithak();
  const { showToast } = useToast();
  const [identityOpen, setIdentityOpen] = useState(false);
  const [clearHistoryOpen, setClearHistoryOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const exportData = () => {
    const payload = JSON.stringify(exportLocalData(), null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `baithak-${currentUserId}-data.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast({ title: 'آپ کی معلومات محفوظ ہو گئیں۔', description: 'فائل صرف اسی browser سے download ہوئی ہے۔', variant: 'success' });
  };

  const clearHistory = () => {
    const persisted = clearSearchHistory(currentUserId);
    setClearHistoryOpen(false);
    showToast({ title: persisted ? 'پچھلی تلاش مٹا دی گئی۔' : 'تلاش کی تاریخ نہیں مٹ سکی۔', variant: persisted ? 'success' : 'error' });
  };

  const resetData = () => {
    const removed = resetLocalData();
    setResetOpen(false);
    if (!removed) {
      showToast({ title: 'مقامی معلومات نہیں مٹ سکیں۔', description: 'براہ کرم browser storage کی اجازت دیکھیں۔', variant: 'error' });
      return;
    }
    window.location.assign(APP_PATHS.home);
  };

  return (
    <div className="space-y-xl">
      <section className="rounded-xl border border-action-secondary bg-surface p-xl shadow-sm sm:p-2xl" aria-labelledby="settings-heading">
        <div className="flex items-start gap-lg">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-status-subtle-warning text-action-brand"><SettingsIcon aria-hidden="true" className="h-6 w-6" /></span>
          <div><p className="font-naskh text-caption text-action-brand">آپ کی بیٹھک</p><h1 id="settings-heading" className="mt-xs font-urdu text-display-small font-bold text-primary">ترتیبات</h1><p className="mt-sm font-urdu text-title-large font-semibold text-secondary">اپنی بیٹھک، اپنے انداز میں۔</p></div>
        </div>
      </section>

      <Card variant="elevated"><CardHeader><CardTitle>میری پہچان</CardTitle><UserRound aria-hidden="true" className="h-6 w-6 text-action-brand" /></CardHeader><CardContent><p className="font-naskh text-body-small text-subtle">اپنی مقامی شناخت اور بیٹھک کی سرگرمی ایک ہی جگہ سے سنبھالیں۔</p><div className="mt-lg grid gap-sm sm:grid-cols-2"><Button variant="outline" onClick={() => setIdentityOpen(true)}>اپنی پہچان بدلیں</Button><SettingLink to={APP_PATHS.profile} icon={<UserRound aria-hidden="true" />}>میرا ڈیرہ</SettingLink><SettingLink to={APP_PATHS.wallet} icon={<WalletCards aria-hidden="true" />}>پیالیوں کا حساب</SettingLink><SettingLink to={`${APP_PATHS.profile}?tab=achievements`} icon={<Eye aria-hidden="true" />}>میرے تمغے</SettingLink></div></CardContent></Card>

      <Card variant="elevated"><CardHeader><div><CardTitle>اطلاعات کی ترتیبات</CardTitle><p className="mt-xs font-naskh text-body-small text-subtle">ترجیحات بدلنے سے پچھلی اطلاعات حذف نہیں ہوں گی۔</p></div></CardHeader><CardContent><Switch label="مقامی اطلاعات" description="بیٹھک کے اندر نئی سرگرمیوں کی اطلاع دکھائیں۔" checked={preferences.notificationsEnabled} onChange={(event) => updatePreferences({ notificationsEnabled: event.target.checked })} /><div className="mt-lg divide-y divide-border rounded-md border border-border px-md">{notificationOptions.map((option) => <div key={option.id} className="py-md"><Switch label={option.label} description={option.description} checked={preferences.notificationCategories[option.id]} disabled={!preferences.notificationsEnabled} onChange={(event) => updatePreferences({ notificationCategories: { ...preferences.notificationCategories, [option.id]: event.target.checked } })} /></div>)}</div><p className="mt-lg font-naskh text-caption text-subtle">یہ اطلاعات صرف اسی براؤزر میں رہتی ہیں۔ براؤزر بند ہونے پر کوئی پسِ منظر یا فوری یاددہانی نہیں بھیجی جاتی۔</p></CardContent></Card>

      <Card variant="elevated"><CardHeader><div><CardTitle>پڑھنے کا انداز</CardTitle><p className="mt-xs font-naskh text-body-small text-subtle">اردو متن کو اپنی نظر کے لیے آرام دہ بنائیں۔</p></div><Eye aria-hidden="true" className="h-6 w-6 text-action-brand" /></CardHeader><CardContent><fieldset><legend className="font-naskh text-body-small font-semibold text-primary">متن کا سائز</legend><div className="mt-md flex flex-wrap gap-sm"><PreferenceButton selected={preferences.textSize === 'default'} onClick={() => updatePreferences({ textSize: 'default' })}>معمول کا متن</PreferenceButton><PreferenceButton selected={preferences.textSize === 'large'} onClick={() => updatePreferences({ textSize: 'large' })}>بڑا متن</PreferenceButton></div></fieldset><fieldset className="mt-xl"><legend className="font-naskh text-body-small font-semibold text-primary">لائنوں کا فاصلہ</legend><div className="mt-md flex flex-wrap gap-sm"><PreferenceButton selected={preferences.readingSpacing === 'default'} onClick={() => updatePreferences({ readingSpacing: 'default' })}>معمول کا فاصلہ</PreferenceButton><PreferenceButton selected={preferences.readingSpacing === 'comfortable'} onClick={() => updatePreferences({ readingSpacing: 'comfortable' })}>آرام دہ فاصلہ</PreferenceButton></div></fieldset><div className="mt-xl"><Switch label="حرکت کم کریں" description="غیر ضروری حرکت کم ہو گی۔ نظام کی حرکت کم کرنے والی ترتیب بھی ہمیشہ مقدم ہے۔" checked={preferences.reducedMotion} onChange={(event) => updatePreferences({ reducedMotion: event.target.checked })} /></div></CardContent></Card>

      <Card variant="elevated"><CardHeader><div><CardTitle>چھپائی گئی باتیں</CardTitle><p className="mt-xs font-naskh text-body-small text-subtle">یہ باتیں آپ کی عمومی محفل سے چھپی ہوئی ہیں، مٹی نہیں۔</p></div><LockKeyhole aria-hidden="true" className="h-6 w-6 text-action-brand" /></CardHeader><CardContent>{hiddenPosts.length === 0 ? <EmptyState heading="ابھی کوئی بات چھپی ہوئی نہیں۔" description="کسی بات کے اختیارات سے چھپائیں، پھر وہ یہاں مل جائے گی۔" /> : <div className="space-y-sm">{hiddenPosts.map((post) => <div key={post.id} className="flex flex-wrap items-center gap-md rounded-md border border-border p-md"><div className="min-w-0 flex-1"><p className="font-urdu text-title-large font-semibold text-primary">{post.title}</p><p className="mt-xs font-naskh text-caption text-subtle">محفوظ پیش منظر؛ مکمل مواد اسی جگہ محفوظ رہتا ہے۔</p></div><Button variant="outline" size="small" onClick={() => { if (unhidePost(post.id)) showToast({ title: 'بات واپس دکھا دی گئی۔', variant: 'success' }); }}>واپس دکھائیں</Button></div>)}</div>}</CardContent></Card>

      <Card variant="elevated"><CardHeader><div><CardTitle>رازداری اور معلومات</CardTitle><p className="mt-xs font-naskh text-body-small text-subtle">آپ کے مقامی مواد پر آپ کا اختیار ہے۔</p></div><FileText aria-hidden="true" className="h-6 w-6 text-action-brand" /></CardHeader><CardContent><div className="grid gap-sm sm:grid-cols-2"><Button variant="outline" startIcon={<Download aria-hidden="true" className="h-4 w-4" />} onClick={exportData}>میری معلومات محفوظ کریں</Button><Button variant="outline" startIcon={<History aria-hidden="true" className="h-4 w-4" />} onClick={() => setClearHistoryOpen(true)}>پچھلی تلاش مٹائیں</Button></div><p className="mt-lg font-naskh text-caption text-subtle">محفوظ فائل میں آپ کی اپنی مقامی سرگرمی شامل ہو سکتی ہے؛ اسے کسی کے ساتھ بانٹنے سے پہلے دیکھ لیں۔ کوئی معلومات کہیں بھیجی نہیں جاتی۔</p></CardContent></Card>

      <Card variant="elevated"><CardHeader><div><CardTitle>بیٹھک دوبارہ شروع کریں</CardTitle><p className="mt-xs font-naskh text-body-small text-subtle">یہ صرف اسی براؤزر کی بیٹھک کی معلومات مٹائے گا۔</p></div><RotateCcw aria-hidden="true" className="h-6 w-6 text-status-error" /></CardHeader><CardContent><InlineAlert variant="warning" title="یہ قدم واپس نہیں ہو گا۔">معلومات محفوظ کرنے کے بعد دوبارہ آغاز کریں تو آپ کی مقامی باتیں، تبصرے، پیالیاں، تمغے اور ترتیبات مٹ جائیں گی؛ ابتدائی مواد محفوظ رہے گا۔</InlineAlert><Button variant="destructive" className="mt-lg" onClick={() => setResetOpen(true)}>بیٹھک دوبارہ شروع کریں</Button></CardContent></Card>

      <Card variant="elevated"><CardHeader><CardTitle>ہماری بیٹھک کے بارے میں</CardTitle></CardHeader><CardContent><p className="font-naskh text-body-small leading-loose text-secondary">بیٹھک ایک مقامی، خیالی اور portfolio نمونہ ہے۔ نیچے موجود تعارفی صفحات سے اس کی حدود، آداب اور مقامی معلومات کے بارے میں مزید پڑھیں۔</p><div className="mt-lg flex flex-wrap gap-sm"><SettingLink to={APP_PATHS.about} icon={<FileText aria-hidden="true" />}>ہماری بیٹھک</SettingLink><SettingLink to={APP_PATHS.guidelines} icon={<FileText aria-hidden="true" />}>بیٹھک کے آداب</SettingLink><SettingLink to={APP_PATHS.privacy} icon={<LockKeyhole aria-hidden="true" />}>رازداری کی پالیسی</SettingLink></div></CardContent></Card>

      <EditProfileDialog open={identityOpen} onClose={() => setIdentityOpen(false)} />
      <Dialog open={clearHistoryOpen} onClose={() => setClearHistoryOpen(false)} title="پچھلی تلاش مٹائیں؟" description="صرف تلاش کی تاریخ مٹے گی؛ باتیں، تبصرے، محفوظ نشانیاں، پیالیوں کا حساب اور پروفائل محفوظ رہیں گے۔" footer={<><Button variant="ghost" onClick={() => setClearHistoryOpen(false)}>رہنے دیں</Button><Button onClick={clearHistory}>جی، مٹا دیں</Button></>}><p className="font-naskh text-body-small leading-loose text-secondary">آپ کی پچھلی تلاش اسی براؤزر میں رکھی جاتی ہے۔ اسے مٹانے کے بعد دوبارہ واپس نہیں لایا جا سکتا۔</p></Dialog>
      <Dialog open={resetOpen} onClose={() => setResetOpen(false)} title="کیا سب کچھ نئے سرے سے شروع کریں؟" description="اس آلے پر محفوظ آپ کی باتیں، تبصرے، پیالیاں، تمغے اور ترتیبات مٹ جائیں گی۔" tone="destructive" footer={<><Button variant="ghost" onClick={() => setResetOpen(false)}>نہیں، رہنے دیں</Button><Button variant="destructive" onClick={resetData}>جی، سب مٹا دیں</Button></>}><p className="font-naskh text-body-small leading-loose text-secondary">خیالی ابتدائی مواد برقرار رہے گا۔ یہ کارروائی کسی دوسرے اطلاقیے یا ویب سائٹ کے مواد کو نہیں چھوئے گی۔</p></Dialog>
    </div>
  );
}

function SettingLink({ to, icon, children }: { to: string; icon: ReactNode; children: ReactNode }) {
  return <Link to={to} className="focus-ring flex min-h-11 items-center gap-sm rounded-md border border-border px-md py-sm font-naskh text-body-small font-semibold text-secondary hover:border-focus hover:bg-muted">{icon}<span>{children}</span></Link>;
}

function PreferenceButton({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return <button type="button" aria-pressed={selected} onClick={onClick} className={`focus-ring rounded-full border px-lg py-sm font-naskh text-body-small transition-colors ${selected ? 'border-action-secondary bg-action-secondary text-on-secondary' : 'border-border bg-surface text-secondary hover:bg-muted'}`}>{children}</button>;
}
