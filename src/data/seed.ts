import postsJson from '@/data/posts.json';
import usersJson from '@/data/users.json';
import { additionalPosts } from '@/data/additional-posts';
import { POLLS_BY_POST_ID } from '@/data/polls';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import type { Comment, Post, User } from '@/types';

export const seedRooms = GOSSIP_ROOMS;
const roomSubcategories = new Map(seedRooms.map((room) => [room.id, room.subcategories]));
const existingSubcategoryByPostId: Record<string, string> = {
  'post-neighbourhood-aunty-network': 'aunties',
  'post-neighbourhood-tea-gathering': 'daily-tales',
  'post-neighbourhood-park-bench': 'neighbours',
  'post-neighbourhood-lost-kite': 'daily-tales',
  'post-family-salary-question': 'family-politics',
  'post-family-group-silence': 'family-groups',
  'post-family-cousin-wedding': 'relatives',
  'post-family-aunt-recipe': 'home-tales',
  'post-weddings-late-groom': 'baraat',
  'post-weddings-house-inspection': 'rishtas',
  'post-weddings-dholki-rumour': 'mehndi',
  'post-weddings-missing-samosas': 'walima',
  'post-work-boss-five-minutes': 'bosses',
  'post-work-friday-holiday': 'office-politics',
  'post-work-free-tea-benefit': 'colleagues',
  'post-work-printer-mystery': 'meetings',
  'post-education-easy-paper': 'exams',
  'post-education-group-assignment': 'college',
  'post-education-library-rumour': 'school',
  'post-education-tea-machine': 'university',
  'post-entertainment-drama-weddings': 'dramas',
  'post-entertainment-cricket-coaches': 'cricket',
  'post-entertainment-hidden-ending': 'films',
  'post-entertainment-match-rumour-debunked': 'social-media',
  'post-organizations-tea-committee': 'institution-tales',
  'post-organizations-new-sign': 'companies',
  'post-organizations-four-day-week': 'jobs',
  'post-organizations-missing-stapler': 'public-institutions',
  'post-random-biscuit-tea': 'daily-life',
  'post-random-early-morning-plan': 'daily-life',
  'post-random-cloud-shape': 'odd-events',
  'post-random-national-tea-day': 'interesting-tales',
};
const originalPosts = (postsJson as Post[]).map((post) => {
  if (post.subcategoryId) {
    return post;
  }

  const roomCategories = roomSubcategories.get(post.roomId) ?? [];
  const roomPostIndex = (postsJson as Post[]).filter((candidate) => candidate.roomId === post.roomId).indexOf(post);
  return {
    ...post,
    subcategoryId: existingSubcategoryByPostId[post.id] ?? roomCategories[roomPostIndex % Math.max(roomCategories.length, 1)]?.id,
  };
});

export const seedPosts = [...originalPosts, ...additionalPosts].map((post) => ({
  ...post,
  poll: POLLS_BY_POST_ID[post.id],
}));
export const seedUsers = usersJson as User[];

const discussionAuthors = ['user-neela-tota', 'user-chai-wala', 'user-zoya'];
const discussionLines = [
  'یہ بات پڑھ کر چائے کا کپ دوبارہ بھرنا پڑا۔',
  'بیٹھک میں ایسی بات پر گفتگو تو بنتی ہے۔',
  'اصل سوال ابھی باقی ہے، مگر قصہ مزے دار ہے۔',
];

export const seedComments: Comment[] = seedPosts.map((post, index) => ({
  id: `seed-comment-${post.id}`,
  postId: post.id,
  authorId: discussionAuthors[index % discussionAuthors.length],
  content: discussionLines[index % discussionLines.length],
  createdAt: new Date(new Date(post.createdAt).getTime() + 60_000).toISOString(),
}));
