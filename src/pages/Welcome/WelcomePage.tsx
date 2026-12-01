import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { CHARACTER_BY_ID } from '@/data/characters';
import { useBaithak } from '@/hooks/useBaithak';
import { isValidNickname } from '@/services/profile.service';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { DecorativePattern } from '@/components/shared/DecorativePattern';
import { CharacterSelector } from '@/components/profile/CharacterSelector';
import { ProfileLocationFields } from '@/components/profile/ProfileLocationFields';

type WelcomeStep = 'welcome' | 'character' | 'nickname' | 'location' | 'success';

export default function WelcomePage() {
  const navigate = useNavigate();
  const { currentUser, profile, saveProfile } = useBaithak();
  const [step, setStep] = useState<WelcomeStep>('welcome');
  const [characterId, setCharacterId] = useState(profile.characterId);
  const [nickname, setNickname] = useState(profile.nickname);
  const [bio, setBio] = useState(profile.bio);
  const [province, setProvince] = useState(profile.province);
  const [city, setCity] = useState(profile.city);
  const [nicknameError, setNicknameError] = useState<string>();
  const [saveFailed, setSaveFailed] = useState(false);
  const steps: WelcomeStep[] = ['welcome', 'character', 'nickname', 'location'];
  const stepNumber = Math.max(1, steps.indexOf(step) + 1);
  const selectedCharacter = CHARACTER_BY_ID.get(characterId);
  const progressLabel = useMemo(() => `مرحلہ ${stepNumber} از 4`, [stepNumber]);

  const next = () => {
    if (step === 'welcome') return setStep('character');
    if (step === 'character') return setStep('nickname');
    if (step === 'nickname') {
      if (!isValidNickname(nickname)) {
        setNicknameError('نام کم از کم دو حروف اور زیادہ سے زیادہ تیس حروف کا ہونا چاہیے۔');
        return;
      }
      setNicknameError(undefined);
      return setStep('location');
    }
    if (step === 'location') {
      const nextProfile = { ...profile, nickname: nickname.trim(), characterId, avatar: selectedCharacter?.avatarReference ?? profile.avatar, bio: bio.trim().slice(0, 160), province, city, onboardingCompleted: true };
      const persisted = saveProfile(nextProfile);
      setSaveFailed(!persisted);
      setStep('success');
    }
  };

  const back = () => {
    if (step === 'character') setStep('welcome');
    if (step === 'nickname') setStep('character');
    if (step === 'location') setStep('nickname');
  };

  const chooseCharacter = (value: string) => {
    setCharacterId(value);
    if (!nickname || nickname === profile.nickname) setNickname(CHARACTER_BY_ID.get(value)?.suggestedNickname ?? nickname);
  };

  if (step === 'success') return <WelcomeShell><Card variant="highlighted" className="relative overflow-hidden p-xl text-center sm:p-3xl"><DecorativePattern variant="corner-ornament" className="pointer-events-none absolute -end-4 -top-4 h-32 w-32 opacity-35" /><div className="relative"><Avatar src={selectedCharacter?.avatarReference ?? currentUser.avatarReference} character={selectedCharacter?.name ?? currentUser.character} alt={nickname} size="3xl" className="mx-auto" /><span className="mx-auto mt-xl flex h-14 w-14 items-center justify-center rounded-full bg-status-subtle-success text-status-success"><CheckCircle2 aria-hidden="true" className="h-8 w-8" /></span><h1 className="mt-lg font-urdu text-display-small font-bold text-primary">اب آپ بھی بیٹھک کا حصہ ہیں!</h1><p className="mt-md font-urdu text-title-large font-semibold text-action-brand">{nickname}</p><p className="mt-md font-naskh text-body leading-loose text-secondary">چائے حاضر ہے، اب اپنی پہلی بات سنائیں۔</p>{saveFailed && <p className="mt-lg rounded-md bg-status-subtle-warning px-md py-sm font-naskh text-body-small text-status-warning">پہچان اسی session میں موجود ہے؛ مستقل Local Storage دستیاب نہیں تھی۔</p>}<div className="mt-xl flex flex-wrap justify-center gap-md"><Button onClick={() => navigate(APP_PATHS.home)}>صحن میں چلیں</Button><Button variant="outline" onClick={() => navigate(APP_PATHS.create)}>کچھ سنانا ہے؟</Button></div></div></Card></WelcomeShell>;

  return <WelcomeShell><div className="mx-auto max-w-3xl"><div className="mb-xl flex items-center justify-between gap-md"><Link to={APP_PATHS.home} className="focus-ring font-urdu text-title-large font-semibold text-brand-brown">بیٹھک</Link><span className="font-naskh text-body-small text-subtle">{progressLabel}</span></div><div className="mb-xl h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label="آن بورڈنگ کی پیش رفت" aria-valuemin={1} aria-valuemax={4} aria-valuenow={stepNumber}><span className="block h-full rounded-full bg-action-secondary transition-all" style={{ width: `${stepNumber * 25}%` }} /></div>{step === 'welcome' && <Card variant="highlighted" className="relative overflow-hidden p-xl text-center sm:p-3xl"><DecorativePattern variant="floral-border" className="pointer-events-none absolute inset-x-0 top-0 h-12 opacity-50" /><div className="relative"><Avatar src="/avatars/choti-aapa.svg" character="چھوٹی آپا" alt="بیٹھک" size="3xl" className="mx-auto" /><h1 className="mt-xl font-urdu text-display-small font-bold text-primary">بیٹھک میں خوش آمدید!</h1><p className="mt-md font-urdu text-title-large font-semibold text-action-brand">چائے ٹھنڈی، باتیں گرم</p><p className="mx-auto mt-lg max-w-xl font-naskh text-body leading-loose text-secondary">یہاں محلے کی باتیں، خاندان کے قصے، دفتر کا شغل اور ہر طرح کی دلچسپ گپ شپ ملے گی۔</p><div className="mt-xl flex flex-wrap justify-center gap-md"><Button onClick={next}>بیٹھک میں شامل ہوں</Button><Button variant="ghost" onClick={() => navigate(APP_PATHS.home)}>ابھی بس باتیں سنیں</Button></div></div></Card>}{step === 'character' && <StepCard title="اپنی پہچان چنیں" description="دیکھتے ہیں آپ کون سے گپ باز ہیں!" onBack={back} onNext={next} nextDisabled={!characterId}><CharacterSelector value={characterId} onChange={chooseCharacter} /></StepCard>}{step === 'nickname' && <StepCard title="آپ کو کیا کہہ کر بلائیں؟" description="اپنی بیٹھک کے لیے کوئی مزاحیہ نام رکھیں۔" onBack={back} onNext={next}><Input label="آپ کا نام" placeholder="کوئی دلچسپ نام لکھیں..." value={nickname} error={nicknameError} maxLength={30} onChange={(event) => { setNickname(event.target.value); setNicknameError(undefined); }} /><Button type="button" variant="outline" size="small" className="mt-md" onClick={() => setNickname(CHARACTER_BY_ID.get(characterId)?.suggestedNickname ?? 'گپ شپ کی ملکہ')}>کوئی اور نام بتائیں</Button></StepCard>}{step === 'location' && <StepCard title="آپ کہاں سے ہیں؟" description="اگر چاہیں تو اپنا علاقہ بتائیں۔" onBack={back} onNext={next}><ProfileLocationFields province={province} city={city} onProvinceChange={(value) => { setProvince(value || null); setCity(null); }} onCityChange={(value) => setCity(value || null)} /><Textarea className="mt-lg" label="اپنا تعارف (اختیاری)" placeholder="اپنی بیٹھک کے لیے ایک چھوٹا سا تعارف..." value={bio} maxLength={160} showCharacterCount autoResize onChange={(event) => setBio(event.target.value)} /><p className="mt-md font-naskh text-caption text-subtle">مقام اختیاری ہے، GPS یا مکمل پتہ نہیں مانگا جائے گا۔</p></StepCard>}</div></WelcomeShell>;
}

function StepCard({ title, description, children, onBack, onNext, nextDisabled = false }: { title: string; description: string; children: ReactNode; onBack: () => void; onNext: () => void; nextDisabled?: boolean }) {
  return <Card variant="elevated" className="p-xl sm:p-2xl"><h1 className="font-urdu text-display-small font-bold text-primary">{title}</h1><p className="mt-sm font-naskh text-body leading-loose text-secondary">{description}</p><div className="mt-xl">{children}</div><div className="mt-xl flex flex-wrap justify-between gap-md"><Button variant="ghost" startIcon={<ArrowRight aria-hidden="true" className="h-4 w-4" />} onClick={onBack}>پیچھے</Button><Button endIcon={<ArrowLeft aria-hidden="true" className="h-4 w-4" />} disabled={nextDisabled} onClick={onNext}>اگلا مرحلہ</Button></div></Card>;
}

function WelcomeShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-page"><DecorativePattern variant="floral-border" className="pointer-events-none h-8 w-full" /><header className="mx-auto flex max-w-5xl items-center justify-between px-lg py-lg sm:px-xl"><Link to={APP_PATHS.home} className="focus-ring rounded-md font-urdu text-heading-2 font-semibold text-brand-brown">بیٹھک</Link><span className="font-naskh text-caption text-subtle">چائے ٹھنڈی، باتیں گرم</span></header><main className="mx-auto max-w-5xl px-lg pb-3xl sm:px-xl">{children}</main></div>;
}
