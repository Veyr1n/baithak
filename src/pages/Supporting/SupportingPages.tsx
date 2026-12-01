import { BookOpen, Copy, Heart, Info, Mail, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { STORAGE_KEYS } from '@/constants/storage';
import { useToast } from '@/hooks/useToast';
import { storageService } from '@/services/storage.service';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';
import { DecorativePattern } from '@/components/shared/DecorativePattern';

export function AboutPage() {
  return <InfoShell eyebrow="آپ کی بیٹھک" title="ہماری بیٹھک" subtitle="چائے ٹھنڈی، باتیں گرم"><div className="space-y-lg"><InfoCard icon={<Heart aria-hidden="true" />} title="ایک ڈیجیٹل محفل">بیٹھک ایک ڈیجیٹل محفل ہے جہاں روزمرہ زندگی کی دلچسپ، مزاحیہ اور خیالی باتوں کو ایک نئے انداز میں پیش کیا جاتا ہے۔</InfoCard><InfoCard icon={<BookOpen aria-hidden="true" />} title="ہر قصے کا اپنا کمرہ">محلے کی گپ شپ سے لے کر دفتر کے قصوں تک، یہاں آٹھ خیالی کمروں میں ہر طرح کی بات کے لیے ایک جگہ موجود ہے۔</InfoCard><InfoCard icon={<Sparkles aria-hidden="true" />} title="چائے، کردار اور قصے">یہ منصوبہ پاکستانی ثقافت، چائے کی محفلوں، اردو زبان اور دوستانہ گفتگو سے متاثر ہے۔ کردار، باتیں اور انعامی پیالیاں سب خیالی نمونے کا حصہ ہیں۔</InfoCard><Disclaimer /></div></InfoShell>;
}

export function GuidelinesPage() {
  const guidelines = [
    ['چائے گرم رکھیں، غصہ نہیں', 'دوسروں سے عزت اور نرمی کے ساتھ بات کریں۔'],
    ['شغل کریں، تنگ نہیں', 'مزاح کسی کی تذلیل یا ہراسانی کا ذریعہ نہ بنے۔'],
    ['افواہ کو خبر نہ بنائیں', 'غیر تصدیق شدہ بات کو پکی خبر کے طور پر پیش نہ کریں۔'],
    ['رازداری کا خیال رکھیں', 'کسی کی ذاتی معلومات، پتہ یا نجی گفتگو شیئر نہ کریں۔'],
    ['اختلاف کریں، بدتمیزی نہیں', 'ہر شخص کو اپنی رائے رکھنے کا حق ہے۔'],
    ['خیالی قصوں کا مزہ لیں', 'مزاحیہ اور فرضی مواد کو حقیقی الزامات کے طور پر پیش نہ کریں۔'],
  ];
  return <InfoShell eyebrow="محفل کا انداز" title="بیٹھک کے آداب" subtitle="باتیں گرم ہوں، لہجہ نہیں۔"><div className="grid gap-md md:grid-cols-2">{guidelines.map(([title, description], index) => <Card key={title} variant={index === 0 ? 'highlighted' : 'elevated'} className="p-xl"><h2 className="font-urdu text-heading-3 font-semibold text-primary">{title}</h2><p className="mt-md font-naskh text-body leading-loose text-secondary">{description}</p></Card>)}</div><Card variant="outlined" className="mt-lg p-xl"><p className="font-naskh text-body-small leading-loose text-secondary">رپورٹ کا بٹن اسی براؤزر پر آپ کی رپورٹ محفوظ کرتا ہے؛ یہ کسی حقیقی نگرانی ٹیم یا مدد کی خدمت تک نہیں پہنچتی۔ اس نمونے میں ذمہ دار گفتگو کی ذمہ داری ہر محفل کے شریک کی ہے۔</p></Card></InfoShell>;
}

export function ContactPage() {
  const { showToast } = useToast();
  const [feedback, setFeedback] = useState(() => storageService.read<string>(STORAGE_KEYS.feedbackDraft, ''));
  const saveFeedback = () => {
    const persisted = storageService.write(STORAGE_KEYS.feedbackDraft, feedback.trim());
    showToast({ title: persisted ? 'آپ کی رائے اسی براؤزر میں محفوظ ہو گئی۔' : 'رائے محفوظ نہیں ہو سکی۔', description: 'یہ پیغام کسی حقیقی مدد ٹیم کو نہیں بھیجا گیا۔', variant: persisted ? 'success' : 'error' });
  };
  const copyFeedback = async () => {
    if (!feedback.trim()) return;
    try {
      await navigator.clipboard.writeText(feedback.trim());
      showToast({ title: 'رائے نقل ہو گئی۔', variant: 'success' });
    } catch {
      showToast({ title: 'رائے نقل نہیں ہو سکی۔', description: 'متن منتخب کر کے دوبارہ نقل کریں۔', variant: 'warning' });
    }
  };
  return <InfoShell eyebrow="آپ کی بات بھی ضروری ہے" title="ہم سے رابطہ کریں" subtitle="کوئی بات رہ گئی ہے؟"><Card variant="elevated" className="p-xl sm:p-2xl"><div className="flex items-start gap-lg"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-status-subtle-warning text-action-brand"><Mail aria-hidden="true" className="h-5 w-5" /></span><div><h2 className="font-urdu text-heading-3 font-semibold text-primary">مقامی رائے</h2><p className="mt-sm font-naskh text-body-small leading-loose text-secondary">اپنی رائے یہاں لکھیں۔ اسے اسی براؤزر میں محفوظ یا نقل کیا جا سکتا ہے، مگر یہ کسی حقیقی مدد کے پتے پر نہیں بھیجی جائے گی۔</p></div></div><Textarea className="mt-xl" label="اپنی رائے لکھیں" value={feedback} maxLength={1000} showCharacterCount autoResize onChange={(event) => setFeedback(event.target.value)} /><div className="mt-lg flex flex-wrap gap-sm"><Button onClick={saveFeedback} disabled={!feedback.trim()}>اسی براؤزر میں محفوظ کریں</Button><Button variant="outline" startIcon={<Copy aria-hidden="true" className="h-4 w-4" />} onClick={copyFeedback} disabled={!feedback.trim()}>رائے نقل کریں</Button></div></Card></InfoShell>;
}

export function PrivacyPage() {
  return <InfoShell eyebrow="صاف بات" title="رازداری کی پالیسی" subtitle="آپ کے مقامی مواد کے بارے میں ہماری سیدھی بات۔"><InfoList items={['ویب سائٹ خیالی ابتدائی مواد استعمال کرتی ہے۔', 'ذاتی انداز، آپ کی بنائی ہوئی باتیں، تبصرے، ووٹ اور محفوظ نشانیاں اسی براؤزر میں رہتے ہیں۔', 'چائے کی پیالیاں اور تمغے خیالی ہیں؛ معلومات مختلف آلات کے درمیان منتقل نہیں ہوتیں۔', 'گمنام انداز صرف دکھائی دینے والی شناخت بدلتا ہے؛ یہ حقیقی گمنامی نہیں ہے۔', 'بند کہانیاں سرور کی رسائی پابندی سے محفوظ نہیں ہیں۔', 'رپورٹس اسی آلے پر رہتی ہیں، اور آپ اپنی مقامی معلومات محفوظ یا مٹا سکتے ہیں۔', 'میزبانی کا نظام تکنیکی درخواست کی معلومات سنبھال سکتا ہے؛ اس صفحے کو باقاعدہ قانونی پالیسی نہ سمجھیں۔']} /></InfoShell>;
}

export function TermsPage() {
  return <InfoShell eyebrow="محفل کی حدیں" title="قواعد و ضوابط" subtitle="یہ بیٹھک تفریح اور portfolio نمونے کے لیے ہے۔"><InfoList items={['کردار اور ابتدائی مواد خیالی ہیں، اور یہ تصدیق شدہ خبروں کا پلیٹ فارم نہیں ہے۔', 'احترام کے ساتھ حصہ لیں اور پہچانے جا سکنے والے لوگوں کے بارے میں نقصان دہ الزامات نہ پھیلائیں۔', 'کسی کی نجی معلومات، پتہ یا ذاتی گفتگو شیئر نہ کریں۔', 'مجازی چائے کی پیالیوں کی کوئی مالی قدر، نقد بدلہ یا ادائیگی کی سہولت نہیں۔', 'براؤزر میں محفوظ مواد صاف ہونے پر مقامی معلومات ضائع ہو سکتی ہیں۔', 'رپورٹس حقیقی نگرانی کی خدمت تک نہیں پہنچتیں؛ یہ مقامی نمونہ ہے۔']} /><Disclaimer /></InfoShell>;
}

function InfoShell({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children: ReactNode }) {
  return <div className="space-y-xl"><Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-4 -top-4 h-28 w-28 opacity-30" /><div className="relative"><p className="font-naskh text-caption text-action-brand">{eyebrow}</p><h1 className="mt-xs font-urdu text-display-small font-bold text-primary">{title}</h1><p className="mt-sm font-urdu text-title-large font-semibold text-secondary">{subtitle}</p></div></Card>{children}</div>;
}

function InfoCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return <Card variant="elevated" className="p-xl"><div className="flex items-start gap-lg"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-status-subtle-warning text-action-brand">{icon}</span><div><h2 className="font-urdu text-heading-3 font-semibold text-primary">{title}</h2><p className="mt-sm font-naskh text-body leading-loose text-secondary">{children}</p></div></div></Card>;
}

function InfoList({ items }: { items: string[] }) {
  return <Card variant="elevated" className="p-xl sm:p-2xl"><ul className="space-y-md">{items.map((item) => <li key={item} className="flex gap-md font-naskh text-body leading-loose text-secondary"><span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-action-secondary" />{item}</li>)}</ul></Card>;
}

function Disclaimer() {
  return <Card variant="outlined" className="flex items-start gap-md p-xl"><Info aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-action-brand" /><p className="font-naskh text-body-small leading-loose text-secondary">بیٹھک ایک interactive frontend نمونہ ہے، حقیقی مشترکہ محفل، خبر رساں ادارہ یا مدد کی خدمت نہیں۔</p></Card>;
}

