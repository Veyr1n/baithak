import type { BaithakCharacter } from '@/types';

export interface CharacterDefinition {
  id: string;
  name: BaithakCharacter;
  description: string;
  avatarReference: string;
  suggestedNickname: string;
}

export const CHARACTER_DEFINITIONS: CharacterDefinition[] = [
  { id: 'choti-aapa', name: 'چھوٹی آپا', description: 'ہر بات کی خبر', avatarReference: '/avatars/choti-aapa.svg', suggestedNickname: 'گپ شپ کی ملکہ' },
  { id: 'neela-tota', name: 'نیلا طوطا', description: 'بات آگے پہنچانے والا', avatarReference: '/avatars/neela-tota.svg', suggestedNickname: 'بے فکر گپ باز' },
  { id: 'bara-buzurg', name: 'بڑا بزرگ', description: 'ہر مسئلے کا حل', avatarReference: '/avatars/bara-buzurg.svg', suggestedNickname: 'بڑی خبر والی' },
  { id: 'chai-wala', name: 'چائے والا', description: 'سب کی بات سنتا ہے', avatarReference: '/avatars/chai-wala.svg', suggestedNickname: 'چائے کا دیوانہ' },
  { id: 'mohalla-khala', name: 'محلے کی خالہ', description: 'خبر سب سے پہلے', avatarReference: '/avatars/mohalla-khala.svg', suggestedNickname: 'محلے کا جاسوس' },
  { id: 'silent-detective', name: 'خاموش جاسوس', description: 'دیکھتا سب ہے، بولتا کم ہے', avatarReference: '/avatars/silent-detective.svg', suggestedNickname: 'بسکٹ کا بادشاہ' },
];

export const CHARACTER_BY_ID = new Map(CHARACTER_DEFINITIONS.map((character) => [character.id, character]));
export const CHARACTER_IDS = new Set(CHARACTER_DEFINITIONS.map((character) => character.id));
export const NICKNAME_SUGGESTIONS = ['گپ شپ کی ملکہ', 'چائے کا دیوانہ', 'محلے کا جاسوس', 'بڑی خبر والی', 'بے فکر گپ باز', 'بسکٹ کا بادشاہ'];
