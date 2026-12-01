import { LOCATION_OPTIONS } from '@/constants/locations';
import { LAYOUT_USER } from '@/data/layout-data';
import { CHARACTER_BY_ID, CHARACTER_DEFINITIONS, CHARACTER_IDS } from '@/data/characters';
import type { LocalUserProfile, User } from '@/types';

const DEFAULT_CHARACTER_ID = 'choti-aapa';

function cleanText(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function validDate(value: unknown): value is string {
  return typeof value === 'string' && !Number.isNaN(new Date(value).getTime());
}

function validLocation(province: unknown, city: unknown) {
  if (typeof province !== 'string' || !province) return { province: null, city: null };
  const option = LOCATION_OPTIONS.find((candidate) => candidate.value === province && candidate.value !== 'all');
  if (!option) return { province: null, city: null };
  return { province, city: typeof city === 'string' && option.cities.includes(city) ? city : null };
}

export function defaultLocalProfile(userId = LAYOUT_USER.id): LocalUserProfile {
  const character = CHARACTER_DEFINITIONS_FOR_DEFAULT();
  return {
    id: userId,
    nickname: LAYOUT_USER.displayName,
    characterId: character.id,
    avatar: character.avatarReference,
    bio: '',
    province: null,
    city: null,
    joinedAt: new Date().toISOString(),
    onboardingCompleted: false,
  };
}

function CHARACTER_DEFINITIONS_FOR_DEFAULT() {
  return CHARACTER_BY_ID.get(DEFAULT_CHARACTER_ID) ?? CHARACTER_DEFINITIONS[0];
}

export function normalizeLocalProfile(value: unknown, userId: string): LocalUserProfile {
  const fallback = defaultLocalProfile(userId);
  if (!value || typeof value !== 'object') return fallback;
  const record = value as Partial<LocalUserProfile>;
  const character = typeof record.characterId === 'string' && CHARACTER_IDS.has(record.characterId)
    ? CHARACTER_BY_ID.get(record.characterId)
    : CHARACTER_BY_ID.get(fallback.characterId);
  const nickname = cleanText(record.nickname);
  const location = validLocation(record.province, record.city);
  return {
    id: userId,
    nickname: nickname.length >= 2 && nickname.length <= 30 ? nickname : fallback.nickname,
    characterId: character?.id ?? fallback.characterId,
    avatar: character?.avatarReference ?? fallback.avatar,
    bio: cleanText(record.bio).slice(0, 160),
    province: location.province,
    city: location.city,
    joinedAt: validDate(record.joinedAt) ? record.joinedAt : fallback.joinedAt,
    onboardingCompleted: Boolean(record.onboardingCompleted),
  };
}

export function profileToUser(profile: LocalUserProfile, baseUser?: User): User {
  const character = CHARACTER_BY_ID.get(profile.characterId);
  return {
    id: profile.id,
    displayName: profile.nickname,
    handle: baseUser?.handle ?? 'baithak_user',
    avatarReference: profile.avatar,
    character: character?.name ?? baseUser?.character,
    bio: profile.bio || baseUser?.bio,
    createdAt: baseUser?.createdAt ?? profile.joinedAt,
  };
}

export function isValidNickname(value: string) {
  const trimmed = value.trim();
  const hasControlCharacter = Array.from(trimmed).some((character) => {
    const code = character.charCodeAt(0);
    return code < 32 || code === 127;
  });
  return trimmed.replace(/\s/g, '').length >= 2 && trimmed.length <= 30 && !hasControlCharacter;
}
