export const REWARDS = {
  welcome: { id: 'welcome', amount: 10, title: 'بیٹھک میں خوش آمدید' },
  profileCompleted: { id: 'profile-completed', amount: 2, title: 'اپنی پہچان مکمل کرنے کا انعام' },
  firstPost: { id: 'first-post', amount: 2, title: 'پہلی بات سنانے کا انعام' },
  firstComment: { id: 'first-comment', amount: 1, title: 'پہلے تبصرے کا انعام' },
  firstPoll: { id: 'first-poll', amount: 1, title: 'پہلی رائے دینے کا انعام' },
  dailyCheckin: { id: 'daily-checkin', amount: 1, title: 'روزانہ حاضری' },
  achievement: { id: 'achievement', amount: 3, title: 'تمغہ حاصل کرنے کا انعام' },
} as const;

export type RewardDefinition = (typeof REWARDS)[keyof typeof REWARDS];
