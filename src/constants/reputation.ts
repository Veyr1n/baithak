export const REPUTATION_POINTS = {
  eligiblePost: 5,
  comment: 2,
  dailyCheckin: 1,
  visitedRoom: 1,
  pollParticipation: 1,
  earnedAchievement: 5,
} as const;

export const REPUTATION_CAPS = {
  posts: 5,
  comments: 10,
  dailyCheckins: 30,
  rooms: 8,
  polls: 8,
} as const;
