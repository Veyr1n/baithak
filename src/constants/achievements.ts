import type { Achievement } from '@/types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-post', title: 'پہلی گپ', description: 'اپنی پہلی اہل بات سنائیں۔', iconReference: 'medal-first-post', target: 1, rewardAmount: 3 },
  { id: 'first-comment', title: 'پہلا تبصرہ', description: 'پہلا درست تبصرہ یا جواب شامل کریں۔', iconReference: 'medal-first-comment', target: 1, rewardAmount: 3 },
  { id: 'tea-lover', title: 'چائے کا شوقین', description: 'پانچ الگ دن روزانہ حاضری لگائیں۔', iconReference: 'medal-tea-lover', target: 5, rewardAmount: 3 },
  { id: 'talkative', title: 'باتونی میاں', description: 'پانچ درست تبصرے یا جوابات شامل کریں۔', iconReference: 'medal-talkative', target: 5, rewardAmount: 3 },
  { id: 'shugh-king', title: 'شغل کا بادشاہ', description: 'تین مزاحیہ باتیں سنائیں۔', iconReference: 'medal-shugh-king', target: 3, rewardAmount: 3 },
  { id: 'neighbourhood-detective', title: 'محلے کا جاسوس', description: 'چار الگ گپ شپ کمرے دیکھیں۔', iconReference: 'medal-detective', target: 4, rewardAmount: 3 },
  { id: 'every-room-guest', title: 'ہر محفل کا مہمان', description: 'تمام آٹھ گپ شپ کمرے دیکھیں۔', iconReference: 'medal-every-room', target: 8, rewardAmount: 3 },
  { id: 'opinion-giver', title: 'رائے دینے والا', description: 'تین الگ کمیونٹی پولز میں رائے دیں۔', iconReference: 'medal-opinion', target: 3, rewardAmount: 3 },
  { id: 'memory-keeper', title: 'یادوں کا رکھوالا', description: 'پانچ الگ باتیں محفوظ کریں۔', iconReference: 'medal-memory', target: 5, rewardAmount: 3 },
  { id: 'baithak-chief', title: 'بیٹھک کا سردار', description: 'دس الگ اہل شرکت milestones مکمل کریں۔', iconReference: 'medal-chief', target: 10, rewardAmount: 3 },
];

export const ACHIEVEMENT_BY_ID = new Map(ACHIEVEMENTS.map((achievement) => [achievement.id, achievement]));
