import {
  Bell,
  Bookmark,
  Check,
  Coffee,
  Heart,
  Info,
  Menu,
  Search,
  Share2,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';

import { GOSSIP_ROOMS } from '@/constants/room-config';
import { BAITHAK_CHARACTERS, Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card';
import { CategoryChip } from '@/components/ui/CategoryChip';
import { Checkbox } from '@/components/ui/Checkbox';
import { Dialog } from '@/components/ui/Dialog';
import { Divider } from '@/components/ui/Divider';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';
import { IconButton } from '@/components/ui/IconButton';
import { InlineAlert } from '@/components/ui/InlineAlert';
import { Input } from '@/components/ui/Input';
import { Radio } from '@/components/ui/Radio';
import { Select } from '@/components/ui/Select';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Switch } from '@/components/ui/Switch';
import { Tabs } from '@/components/ui/Tabs';
import { Textarea } from '@/components/ui/Textarea';
import { ToastProvider } from '@/components/ui/Toast';
import { Tooltip } from '@/components/ui/Tooltip';
import { Spinner, TextSkeleton, CardSkeleton, ListSkeleton } from '@/components/ui/Skeleton';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { ReactionControl, REACTIONS, type ReactionId } from '@/components/shared/ReactionControl';
import { VoteControl, type VoteSelection } from '@/components/shared/VoteControl';
import { useToast } from '@/hooks/useToast';
import { cn } from '@/utils/cn';

interface ShowcaseSectionProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

function ShowcaseSection({ title, description, children }: ShowcaseSectionProps) {
  return (
    <section className="rounded-xl border border-border bg-surface p-xl shadow-sm sm:p-2xl">
      <div className="mb-xl">
        <h2 className="font-urdu text-heading-2 font-semibold text-primary">{title}</h2>
        {description && <p className="mt-sm max-w-3xl font-naskh text-body-small text-subtle">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function TokenSwatch({ label, token, className }: { label: string; token: string; className: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-background-page">
      <div className={cn('h-20 w-full', className)} />
      <div className="p-md font-naskh">
        <p className="text-body-small font-semibold text-primary">{label}</p>
        <p className="mt-xs break-all font-mono text-caption text-subtle">{token}</p>
      </div>
    </div>
  );
}

function DesignSystemContent() {
  const { showToast } = useToast();
  const [filterSelected, setFilterSelected] = useState(true);
  const [removable, setRemovable] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState('neighbourhood');
  const [vote, setVote] = useState<VoteSelection>('up');
  const [reaction, setReaction] = useState<ReactionId>('tea');
  const [dialog, setDialog] = useState<'confirmation' | 'information' | null>(null);
  const [tab, setTab] = useState('latest');
  const [searchValue, setSearchValue] = useState('');
  const [story, setStory] = useState('');
  const [location, setLocation] = useState('');
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);

  const handleVote = (selection: Exclude<VoteSelection, null>) => {
    setVote((current) => (current === selection ? null : selection));
    showToast({
      title: selection === 'up' ? 'پسندیدگی درج ہو گئی۔' : 'ناپسندیدگی درج ہو گئی۔',
      variant: 'information',
      duration: 2200,
    });
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-page pb-5xl">
      <header className="relative overflow-hidden border-b border-border bg-brand-brown text-on-brand">
        <DecorativePattern variant="floral-border" className="absolute inset-x-0 bottom-0 h-12 w-full opacity-70" />
        <div className="relative mx-auto max-w-[1440px] px-lg py-3xl sm:px-xl lg:px-3xl">
          <div className="flex flex-wrap items-center justify-between gap-lg">
            <div>
              <p className="font-naskh text-body-small text-on-brand opacity-80">Development-only page · Phase 02</p>
              <h1 className="mt-sm font-urdu text-display font-semibold">بیٹھک کا ڈیزائن نظام</h1>
              <p className="mt-sm max-w-2xl font-naskh text-body-large text-on-brand opacity-90">چائے ٹھنڈی، باتیں گرم</p>
            </div>
            <div className="rounded-full border border-on-brand bg-on-brand px-lg py-sm font-naskh text-body-small text-brand-brown opacity-90">صرف مقامی جائزے کے لیے</div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px] flex-col gap-2xl px-lg py-2xl sm:px-xl lg:px-3xl">
        <ShowcaseSection title="ڈیزائن نظام کا تعارف" description="یہ صفحہ Phase 02 کے tokens، قابلِ استعمال components، accessibility states اور responsive رویّے کو ایک جگہ دکھاتا ہے۔ تمام interactions اس showcase تک محدود ہیں اور Local Storage کو نہیں بدلتے۔">
          <div className="grid gap-lg md:grid-cols-3">
            <InlineAlert variant="success" title="اردو فونٹس موجود ہیں">Noto Nastaliq Urdu اور Noto Naskh Arabic مقامی طور پر load ہو رہے ہیں۔</InlineAlert>
            <InlineAlert variant="information" title="RTL بنیاد">تمام controls logical start/end properties کے ساتھ بنائے گئے ہیں۔</InlineAlert>
            <InlineAlert variant="warning" title="عارضی illustrations">کرداروں کے لیے ابھی fallback avatars اور custom SVG placeholders استعمال ہو رہے ہیں۔</InlineAlert>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Brand colours" description="Reference textile کی شوخ magenta، mustard اور coral energy کو readable UI palette کے ساتھ decorative accents میں رکھا گیا ہے۔">
          <div className="grid grid-cols-2 gap-md sm:grid-cols-3 lg:grid-cols-5">
            <TokenSwatch label="چائے براؤن" token="--primitive-chai-brown · #855331" className="bg-brand-brown" />
            <TokenSwatch label="گہرا براؤن" token="--primitive-dark-brown · #62401F" className="bg-[#62401f]" />
            <TokenSwatch label="مسٹرڈ" token="--primitive-mustard · #FFB52E" className="bg-action-secondary" />
            <TokenSwatch label="روایتی سبز" token="--primitive-green · #29865C" className="bg-action-primary" />
            <TokenSwatch label="کوراگرافک میجنٹا" token="decorative only · #6B1F67" className="bg-[#6b1f67]" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Semantic colours">
          <div className="grid grid-cols-2 gap-md sm:grid-cols-4">
            <TokenSwatch label="صفحہ" token="--color-background-page" className="bg-page" />
            <TokenSwatch label="سطح" token="--color-background-surface" className="bg-surface" />
            <TokenSwatch label="خاموش سطح" token="--color-background-muted" className="bg-muted" />
            <TokenSwatch label="بارڈر" token="--color-border-default" className="bg-border" />
            <TokenSwatch label="کامیابی" token="--color-status-success" className="bg-status-success" />
            <TokenSwatch label="انتباہ" token="--color-status-warning" className="bg-status-warning" />
            <TokenSwatch label="غیر جانب دار" token="--color-status-neutral" className="bg-status-neutral" />
            <TokenSwatch label="غلطی" token="--color-status-error" className="bg-status-error" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Typography scale" description="Nastaliq expressive headings کے لیے اور Naskh compact controls، labels اور helper text کے لیے استعمال ہوتا ہے۔">
          <div className="grid gap-lg md:grid-cols-2">
            {[
              ['Display', 'text-display', 'بیٹھک میں خوش آمدید'],
              ['Heading 1', 'text-heading-1', 'چائے ٹھنڈی، باتیں گرم'],
              ['Heading 2', 'text-heading-2', 'گرما گرم موضوعات'],
              ['Heading 3', 'text-heading-3', 'گھر اور محلہ'],
              ['Title Large', 'text-title-large', 'کچھ سنانا ہے؟'],
              ['Body Large', 'text-body-large', 'محلے کی بات کبھی چھوٹی نہیں ہوتی۔'],
              ['Body', 'text-body', 'ہوا کچھ یوں کہ بات چائے کے ساتھ نکلی۔'],
              ['Body Small', 'text-body-small', 'ابھی نئی بات آئی ہے۔'],
              ['Caption', 'text-caption', 'صرف مثال کے طور پر'],
            ].map(([label, className, content]) => (
              <div key={label} className="rounded-md border border-border bg-background-page p-lg">
                <p className="mb-sm font-mono text-caption text-subtle" dir="ltr">{label}</p>
                <p className={cn('font-urdu text-primary', className)}>{content}</p>
              </div>
            ))}
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Spacing scale">
          <div className="grid gap-md sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['xs', '4px'], ['sm', '8px'], ['md', '12px'], ['lg', '16px'], ['xl', '24px'],
              ['2xl', '32px'], ['3xl', '48px'], ['4xl', '64px'], ['5xl', '80px'],
            ].map(([token, value]) => (
              <div key={token} className="flex items-center gap-md rounded-md border border-border bg-background-page p-md">
                <span className="block shrink-0 rounded-xs bg-action-secondary" style={{ width: `var(--space-${token})`, height: 'var(--space-lg)' }} />
                <span className="font-mono text-caption text-subtle" dir="ltr">spacing-{token} · {value}</span>
              </div>
            ))}
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Border radius and elevation">
          <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['XS', 'rounded-xs', 'radius-xs · 4px'],
              ['SM', 'rounded-sm', 'radius-sm · 8px'],
              ['MD', 'rounded-md', 'radius-md · 12px'],
              ['LG', 'rounded-lg', 'radius-lg · 16px'],
              ['XL', 'rounded-xl', 'radius-xl · 24px'],
              ['Full', 'rounded-full', 'radius-full · 9999px'],
            ].map(([label, radius, token]) => (
              <div key={label} className={cn('flex h-24 items-center justify-center border border-border bg-muted font-naskh text-body-small text-secondary', radius)}>
                {label} <span className="ms-sm font-mono text-caption text-subtle" dir="ltr">{token}</span>
              </div>
            ))}
          </div>
          <Divider className="my-xl" />
          <div className="grid gap-lg sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['No shadow', 'shadow-none'], ['Small shadow', 'shadow-sm'], ['Medium shadow', 'shadow-md'], ['Large shadow', 'shadow-lg'],
            ].map(([label, shadow]) => (
              <div key={label} className={cn('rounded-lg border border-border bg-surface p-xl font-naskh text-body-small text-secondary', shadow)}>{label}</div>
            ))}
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Button variants and sizes" description="Urdu text کے لیے minimum heights اور flexible vertical padding استعمال ہوتی ہے تاکہ Nastaliq glyphs clip نہ ہوں۔">
          <div className="flex flex-wrap items-center gap-md">
            <Button variant="primary" startIcon={<Sparkles className="h-5 w-5" />}>کچھ سنانا ہے؟</Button>
            <Button variant="secondary">محفوظ کریں</Button>
            <Button variant="brand">بات پھیلا دیں</Button>
            <Button variant="outline">واپس جائیں</Button>
            <Button variant="ghost">مزید دیکھیں</Button>
            <Button variant="destructive">حذف کریں</Button>
          </div>
          <div className="mt-xl flex flex-wrap items-center gap-md">
            <Button size="small">چھوٹا</Button>
            <Button size="medium">درمیانہ</Button>
            <Button size="large">بڑا بٹن</Button>
            <Button loading>جمع ہو رہا ہے</Button>
            <Button disabled>دستیاب نہیں</Button>
          </div>
          <div className="mt-xl max-w-md">
            <Button fullWidth endIcon={<Share2 className="h-5 w-5" />}>بات پھیلا دیں</Button>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Icon buttons, tooltips and controls">
          <div className="flex flex-wrap items-center gap-md">
            <Tooltip content="محفوظ کریں"><IconButton icon={<Bookmark className="h-5 w-5" />} aria-label="محفوظ کریں" /></Tooltip>
            <Tooltip content="اطلاعات"><IconButton icon={<Bell className="h-5 w-5" />} aria-label="اطلاعات" variant="outline" /></Tooltip>
            <Tooltip content="شیئر کریں"><IconButton icon={<Share2 className="h-5 w-5" />} aria-label="شیئر کریں" variant="default" size="large" /></Tooltip>
            <Tooltip content="تلاش"><IconButton icon={<Search className="h-5 w-5" />} aria-label="تلاش" variant="subtle" /></Tooltip>
            <Tooltip content="لوڈ ہو رہا ہے"><IconButton icon={<Menu className="h-5 w-5" />} aria-label="لوڈ ہو رہا ہے" loading /></Tooltip>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Input fields and textarea">
          <div className="grid gap-xl lg:grid-cols-2">
            <div className="space-y-lg">
              <Input label="بات کا عنوان" placeholder="بات کا عنوان" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} startIcon={<Search className="h-5 w-5" />} />
              <Input label="تلاش" placeholder="کس کی بات ڈھونڈ رہے ہیں؟" direction="rtl" helperText="کسی نام، جگہ یا موضوع سے تلاش کریں۔" />
              <Input label="ای میل" type="email" placeholder="اپنا ای میل لکھیں" direction="ltr" error="براہِ کرم درست ای میل لکھیں۔" />
              <Input label="پڑھنے کے لیے بند" value="یہ input صرف دکھانے کے لیے ہے" readOnly helperText="یہ مواد تبدیل نہیں کیا جا سکتا۔" />
            </div>
            <div>
              <Textarea label="پوری کہانی سنائیں" placeholder="ہوا کچھ یوں کہ..." value={story} onChange={(event) => setStory(event.target.value)} maxLength={240} showCharacterCount autoResize helperText="اپنی بات آرام سے سنائیں۔" />
              <div className="mt-lg rounded-md bg-muted p-lg font-naskh text-body-small text-secondary">لکھا گیا: <span dir="ltr">{story.length}</span> حروف</div>
            </div>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Dropdowns and filters">
          <div className="grid gap-xl lg:grid-cols-2">
            <Select label="آپ کہاں سے ہیں؟" value={location} onChange={(event) => setLocation(event.target.value)} placeholder="جگہ منتخب کریں" options={[
              { value: 'pakistan', label: 'پورا پاکستان' }, { value: 'punjab', label: 'پنجاب' }, { value: 'sindh', label: 'سندھ' }, { value: 'kpk', label: 'خیبر پختونخوا' }, { value: 'balochistan', label: 'بلوچستان' }, { value: 'islamabad', label: 'اسلام آباد' }, { value: 'gb', label: 'گلگت بلتستان' }, { value: 'ajk', label: 'آزاد کشمیر' },
            ]} />
            <Select label="کمرہ" value={selectedRoom} onChange={(event) => setSelectedRoom(event.target.value)} options={GOSSIP_ROOMS.map((room) => ({ value: room.id, label: room.title }))} />
          </div>
          <div className="mt-xl flex flex-wrap items-center gap-sm">
            <FilterChip selected={filterSelected} onClick={() => setFilterSelected((current) => !current)}>تازہ ترین</FilterChip>
            <FilterChip icon={<Heart className="h-4 w-4" />}>گرما گرم</FilterChip>
            <FilterChip removable={removable} onRemove={() => setRemovable(false)}>صرف پکی خبر</FilterChip>
            <FilterChip disabled>صرف شغل</FilterChip>
            <FilterChip>سب باتیں</FilterChip>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Status badges and category chips">
          <div className="flex flex-wrap items-center gap-sm">
            <StatusBadge kind="shugh" />
            <StatusBadge kind="afwah" />
            <StatusBadge kind="pakki-khabar" />
            <StatusBadge kind="jhoot-nikli" />
            <StatusBadge kind="trending" size="medium" />
            <StatusBadge kind="locked" tone="solid" />
            <StatusBadge kind="new" tone="solid" />
          </div>
          <div className="mt-xl flex flex-wrap gap-sm">
            {GOSSIP_ROOMS.map((room) => <CategoryChip key={room.id} roomId={room.id} selected={selectedRoom === room.id} onClick={() => setSelectedRoom(room.id)} />)}
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Cards">
          <div className="grid gap-lg md:grid-cols-3">
            <Card>
              <CardHeader><div><CardTitle>گرم چائے، گرم بات</CardTitle><CardDescription>کمرہ · گھر اور محلہ</CardDescription></div><StatusBadge kind="shugh" /></CardHeader>
              <CardContent><p className="font-naskh text-body text-secondary">محلے میں آج پھر کسی نے گملہ غلط دروازے پر رکھ دیا۔</p></CardContent>
              <CardFooter><Button size="small" variant="ghost">پوری بات</Button><span className="font-naskh text-body-small text-subtle">۳ تبصرے</span></CardFooter>
            </Card>
            <Card variant="elevated"><CardHeader><div><CardTitle>ہلکی سی افواہ</CardTitle><CardDescription>کمرہ · دفتر اور کاروبار</CardDescription></div><StatusBadge kind="afwah" /></CardHeader><CardContent><p className="font-naskh text-body text-secondary">میٹنگ کے بعد بسکٹ واقعی کم تھے یا بات کچھ اور ہے؟</p></CardContent></Card>
            <Card variant="interactive" role="button" tabIndex={0} onKeyDown={() => undefined}><CardContent><div className="flex items-center gap-md"><Avatar character="چائے والا" /><div><CardTitle>چائے والے صاحب</CardTitle><CardDescription>بات پر کلک کر کے دیکھیں</CardDescription></div></div></CardContent></Card>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Avatars" description="حتمی illustrated character assets آنے تک fallback identities واضح طور پر عارضی ہیں۔ missing image source بھی محفوظ fallback دکھاتا ہے۔">
          <div className="flex flex-wrap items-end gap-xl">
            {BAITHAK_CHARACTERS.map((character) => <div key={character} className="flex flex-col items-center gap-sm"><Avatar character={character} size="lg" status="online" /><span className="font-naskh text-caption text-secondary">{character}</span></div>)}
            <div className="flex flex-col items-center gap-sm"><Avatar anonymous size="xl" /><span className="font-naskh text-caption text-secondary">گمنام</span></div>
            <div className="flex flex-col items-center gap-sm"><Avatar src="/missing-avatar.jpg" alt="غائب تصویر" fallback="؟" size="md" /><span className="font-naskh text-caption text-secondary">غائب تصویر</span></div>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Voting controls and reactions">
          <div className="flex flex-wrap items-center gap-xl">
            <VoteControl count={vote === 'up' ? 12 : vote === 'down' ? 10 : 11} selected={vote} onVote={handleVote} />
            <VoteControl count={-3} orientation="horizontal" selected="down" />
            <VoteControl count={0} disabled />
            <VoteControl count={8} loading />
          </div>
          <div className="mt-xl flex flex-wrap gap-sm">
            {REACTIONS.map((item) => <ReactionControl key={item.id} reaction={item.id} count={item.id === reaction ? 4 : 0} selected={item.id === reaction} onSelect={setReaction} />)}
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Dialogs and toasts">
          <div className="flex flex-wrap gap-md">
            <Button variant="outline" onClick={() => setDialog('confirmation')}>حذف کرنے کا ڈائیلاگ</Button>
            <Button variant="secondary" onClick={() => setDialog('information')}>معلوماتی ڈائیلاگ</Button>
            <Button onClick={() => showToast({ title: 'بات پہنچ گئی!', description: 'آپ کی بات بیٹھک میں آ گئی ہے۔', variant: 'success' })}>کامیابی کا toast</Button>
            <Button variant="destructive" onClick={() => showToast({ title: 'کچھ گڑبڑ ہو گئی۔', description: 'دوبارہ کوشش کریں۔', variant: 'error' })}>غلطی کا toast</Button>
            <Button variant="secondary" onClick={() => showToast({ title: 'چائے ابھی گرم ہے۔', variant: 'warning' })}>انتباہ کا toast</Button>
          </div>
          <Dialog open={dialog === 'confirmation'} onClose={() => setDialog(null)} title="بات واپس لے لیں؟" description="کیا آپ واقعی یہ بات حذف کرنا چاہتے ہیں؟" tone="destructive" footer={<><Button variant="ghost" onClick={() => setDialog(null)}>نہیں، رہنے دیں</Button><Button variant="destructive" onClick={() => { setDialog(null); showToast({ title: 'بات ہٹا دی گئی۔', variant: 'success' }); }}>جی، حذف کریں</Button></>}>
            <p className="font-naskh text-body text-secondary">یہ صرف showcase کا confirmation dialog ہے، اصل data میں کوئی تبدیلی نہیں ہوگی۔</p>
          </Dialog>
          <Dialog open={dialog === 'information'} onClose={() => setDialog(null)} title="بیٹھک کے آداب" description="بات نرم ہو تو محفل لمبی چلتی ہے۔" tone="information" footer={<Button onClick={() => setDialog(null)}>سمجھ گیا</Button>}>
            <p className="font-naskh text-body text-secondary">یہ معلوماتی modal keyboard focus trap، Escape closing اور focus restoration دکھاتا ہے۔</p>
          </Dialog>
        </ShowcaseSection>

        <ShowcaseSection title="Empty states">
          <div className="grid gap-lg md:grid-cols-3">
            <EmptyState heading="ابھی تک کوئی بات دل کو نہیں لگی؟" description="محفوظ کی ہوئی باتیں یہاں نظر آئیں گی۔" action={<Button size="small">گرما گرم باتیں دیکھیں</Button>} />
            <EmptyState heading="لگتا ہے آج سب خاموش ہیں۔" description="تھوڑی دیر بعد پھر چائے کے ساتھ آئیے۔" illustration={<Coffee aria-hidden="true" className="h-8 w-8" />} />
            <EmptyState heading="جس بات کی تلاش تھی، وہ نہیں ملی۔" description="الفاظ بدل کر دوبارہ تلاش کریں۔" action={<Button size="small" variant="outline">تلاش صاف کریں</Button>} />
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Loading and skeleton states">
          <div className="grid gap-xl lg:grid-cols-3">
            <div className="rounded-md border border-border bg-background-page p-lg"><Spinner /></div>
            <div className="rounded-md border border-border bg-background-page p-lg"><TextSkeleton lines={4} /></div>
            <CardSkeleton />
          </div>
          <div className="mt-xl"><ListSkeleton count={2} /></div>
        </ShowcaseSection>

        <ShowcaseSection title="Checkbox، radio اور switch">
          <div className="grid gap-xl md:grid-cols-3">
            <div className="space-y-lg"><Checkbox label="مجھے نئی اطلاعات دیں" checked={checked} onChange={(event) => setChecked(event.target.checked)} description="بیٹھک کی تازہ گپ سے باخبر رہیں۔" /><Checkbox label="غلطی والا نمونہ" error="یہ صرف validation example ہے۔" /></div>
            <div className="space-y-lg"><Radio name="room" label="تازہ ترین" defaultChecked /><Radio name="room" label="گرما گرم" description="زیادہ بات ہونے والے موضوعات" /></div>
            <Switch label="کم حرکت" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} description="animation کو کم کریں" />
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Tabs، inline alert اور tooltip">
          <Tabs items={[{ id: 'latest', label: 'تازہ ترین' }, { id: 'trending', label: 'گرما گرم' }, { id: 'saved', label: 'محفوظ شدہ' }]} value={tab} onChange={setTab} />
          <div id={`${tab}-panel`} role="tabpanel" className="mt-lg rounded-md bg-muted p-lg font-naskh text-body-small text-secondary">منتخب حصہ: {tab === 'latest' ? 'تازہ ترین' : tab === 'trending' ? 'گرما گرم' : 'محفوظ شدہ'}</div>
          <div className="mt-xl flex flex-wrap items-center gap-lg"><InlineAlert variant="information" title="یاد رہے">رنگ کے ساتھ icon اور متن بھی status بتا رہے ہیں۔</InlineAlert><Tooltip content="یہ ایک مددگار اشارہ ہے"><Button variant="ghost" startIcon={<Info className="h-5 w-5" />}>مدد</Button></Tooltip></div>
        </ShowcaseSection>

        <ShowcaseSection title="Decorative patterns" description="یہ lightweight original SVGs reference textile کے pattern language سے متاثر ہیں۔ یہ purely decorative ہیں اور assistive technology سے hidden رہتے ہیں۔">
          <div className="space-y-xl">
            <DecorativePattern variant="floral-border" className="h-16 w-full rounded-md object-cover" />
            <DecorativePattern variant="section-divider" className="h-12 w-full" />
            <div className="flex items-center justify-between gap-xl"><DecorativePattern variant="corner-ornament" className="h-32 w-32" /><DecorativePattern variant="chai-cup" className="h-32 w-40" /><DecorativePattern variant="wave-divider" className="h-20 min-w-0 flex-1" /></div>
          </div>
        </ShowcaseSection>

        <ShowcaseSection title="Responsive component examples" description="یہ grid 360px سے چھوٹی desktop تک controls کو wrapping، flexible width اور touch-friendly height کے ساتھ دکھاتی ہے۔">
          <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-4">
            <Button fullWidth startIcon={<Check className="h-5 w-5" />}>محفوظ کریں</Button>
            <Button fullWidth variant="secondary">کمرہ بدلیں</Button>
            <Button fullWidth variant="outline">واپس جائیں</Button>
            <Button fullWidth variant="brand">بات پھیلائیں</Button>
          </div>
          <div className="mt-xl grid gap-lg lg:grid-cols-3"><Input label="نام" placeholder="اپنا نام لکھیں" /><Select label="موضوع" options={GOSSIP_ROOMS.slice(0, 3).map((room) => ({ value: room.id, label: room.title }))} /><Button size="large" fullWidth>کچھ سنانا ہے؟</Button></div>
        </ShowcaseSection>
      </div>
    </main>
  );
}

export default function DesignSystemPage() {
  return (
    <ToastProvider>
      <DesignSystemContent />
    </ToastProvider>
  );
}
