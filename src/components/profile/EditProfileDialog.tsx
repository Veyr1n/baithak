import { useEffect, useState } from 'react';

import { CHARACTER_BY_ID } from '@/data/characters';
import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { isValidNickname } from '@/services/profile.service';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { CharacterSelector } from '@/components/profile/CharacterSelector';
import { ProfileLocationFields } from '@/components/profile/ProfileLocationFields';

export function EditProfileDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { persistenceAvailable, profile, saveProfile } = useBaithak();
  const { showToast } = useToast();
  const [characterId, setCharacterId] = useState(profile.characterId);
  const [nickname, setNickname] = useState(profile.nickname);
  const [bio, setBio] = useState(profile.bio);
  const [province, setProvince] = useState(profile.province);
  const [city, setCity] = useState(profile.city);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!open) return;
    setCharacterId(profile.characterId);
    setNickname(profile.nickname);
    setBio(profile.bio);
    setProvince(profile.province);
    setCity(profile.city);
    setError(undefined);
  }, [open, profile]);

  const save = () => {
    if (!isValidNickname(nickname)) {
      setError('نام کم از کم دو حروف اور زیادہ سے زیادہ تیس حروف کا ہونا چاہیے۔');
      return;
    }
    const character = CHARACTER_BY_ID.get(characterId);
    const persisted = saveProfile({
      ...profile,
      nickname: nickname.trim(),
      characterId,
      avatar: character?.avatarReference ?? profile.avatar,
      bio: bio.trim().slice(0, 160),
      province,
      city,
    });
    if (persisted) {
      showToast({ title: 'آپ کی پہچان بدل گئی!', variant: 'success' });
      onClose();
      return;
    }
    showToast({ title: 'پہچان اسی session میں بدل گئی۔', variant: 'warning' });
    setError('تبدیلی اسی session میں رکھی گئی ہے؛ Local Storage دستیاب نہیں تھی۔');
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="اپنی پہچان بدلیں"
      description="آپ کی اصل شناخت اور پچھلی سرگرمی برقرار رہے گی۔"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            رہنے دیں
          </Button>
          <Button onClick={save}>تبدیلیاں محفوظ کریں</Button>
        </>
      }
    >
      <div className="space-y-lg">
        <CharacterSelector value={characterId} onChange={setCharacterId} />
        <Input
          label="آپ کا نام"
          value={nickname}
          maxLength={30}
          error={error}
          onChange={(event) => {
            setNickname(event.target.value);
            setError(undefined);
          }}
        />
        <Textarea
          label="مختصر تعارف (اختیاری)"
          value={bio}
          maxLength={160}
          showCharacterCount
          autoResize
          onChange={(event) => setBio(event.target.value)}
        />
        <ProfileLocationFields
          province={province}
          city={city}
          onProvinceChange={(value) => {
            setProvince(value || null);
            setCity(null);
          }}
          onCityChange={(value) => setCity(value || null)}
        />
        {!persistenceAvailable && (
          <p className="font-naskh text-caption text-status-warning">
            Local Storage دستیاب نہیں؛ تبدیلی صرف اس session میں رہے گی۔
          </p>
        )}
      </div>
    </Dialog>
  );
}
