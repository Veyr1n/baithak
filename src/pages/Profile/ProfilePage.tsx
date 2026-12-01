import { Bookmark, BriefcaseBusiness, Settings, Trophy, UserRound, WalletCards } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { seedComments } from '@/data/seed';
import { useBaithak } from '@/hooks/useBaithak';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Tabs } from '@/components/ui/Tabs';
import { Avatar } from '@/components/ui/Avatar';
import { EditProfileDialog } from '@/components/profile/EditProfileDialog';
import { GossipFeed } from '@/components/posts/GossipFeed';
import { AchievementDialog } from '@/components/gamification/AchievementDialog';
import { AchievementGrid } from '@/components/gamification/AchievementGrid';
import { ACHIEVEMENT_BY_ID } from '@/constants/achievements';

const PROFILE_TABS = [
  { id: 'posts', label: 'میری باتیں' },
  { id: 'comments', label: 'میرے تبصرے' },
  { id: 'saved', label: 'محفوظ شدہ' },
  { id: 'achievements', label: 'میرے تمغے' },
];

export default function ProfilePage() {
  const [params, setParams] = useSearchParams();
  const [editOpen, setEditOpen] = useState(false);
  const { availablePosts, comments, currentUser, currentUserId, earnedAchievements, getAchievementProgress, isHidden, leaderboard, profile, savedPosts, teaBalance } = useBaithak();
  const tab = PROFILE_TABS.some((item) => item.id === params.get('tab')) ? params.get('tab') ?? 'posts' : 'posts';
  const [selectedAchievement, setSelectedAchievement] = useState<string | null>(null);
  const myPosts = useMemo(() => availablePosts.filter((post) => post.authorId === currentUserId).sort((first, second) => new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()), [availablePosts, currentUserId]);
  const availablePostIds = useMemo(() => new Set(availablePosts.map((post) => post.id)), [availablePosts]);
  const myComments = useMemo(() => [...seedComments, ...comments].filter((comment) => comment.authorId === currentUserId && availablePostIds.has(comment.postId)).sort((first, second) => second.createdAt.localeCompare(first.createdAt)), [availablePostIds, comments, currentUserId]);
  const saved = useMemo(() => savedPosts.filter((savedPost) => availablePostIds.has(savedPost.postId) && !isHidden(savedPost.postId)).sort((first, second) => second.savedAt.localeCompare(first.savedAt)), [availablePostIds, isHidden, savedPosts]);
  const commentsCount = myComments.length;
  const location = [profile.city, profile.province].filter(Boolean).join('، ');
  const joined = new Intl.DateTimeFormat('ur-PK', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(profile.joinedAt));

  const rank = leaderboard.find((entry) => entry.userId === currentUserId)?.rank;
  const selected = selectedAchievement ? ACHIEVEMENT_BY_ID.get(selectedAchievement) ?? null : null;
  const selectedEarned = earnedAchievements.find((achievement) => achievement.achievementId === selectedAchievement);
  return <div className="space-y-xl"><ProfileHeader currentUser={currentUser} bio={profile.bio} location={location} joined={joined} onEdit={() => setEditOpen(true)} /><ProfileStatistics posts={myPosts.length} comments={commentsCount} teaBalance={teaBalance} rank={rank} /><ProfileQuickActions /><Tabs items={PROFILE_TABS} value={tab} onChange={(value) => setParams(value === 'posts' ? new URLSearchParams() : new URLSearchParams({ tab: value }))} />{tab === 'posts' && <section id="posts-panel" role="tabpanel" aria-label="میری باتیں"><GossipFeed posts={myPosts} allPostsCount={myPosts.length} users={[]} filters={{ sort: 'latest', classification: 'all', location: 'all', lockedOnly: false }} onResetFilters={() => undefined} onResetLocation={() => undefined} emptyRoomState={{ heading: 'ابھی آپ نے کوئی بات نہیں سنائی۔', description: 'چائے حاضر ہے، اپنی پہلی بات سنائیں!', action: <Button onClick={() => window.location.assign(APP_PATHS.create)}>کچھ سنانا ہے؟</Button> }} sectionTitle="میری باتیں" /></section>}{tab === 'comments' && <MyComments comments={myComments} posts={availablePosts} />}{tab === 'saved' && <SavedPreview saved={saved} posts={availablePosts} count={saved.length} />}{tab === 'achievements' && <section id="achievements-panel" role="tabpanel" aria-label="میرے تمغے"><AchievementGrid earned={earnedAchievements} getProgress={getAchievementProgress} onSelect={setSelectedAchievement} /><AchievementDialog achievement={selected} progress={selected ? getAchievementProgress(selected.id) : 0} earnedAt={selectedEarned?.earnedAt} onClose={() => setSelectedAchievement(null)} /></section>}{/* The dialog uses the same profile source as onboarding and header identity. */}<EditProfileDialog open={editOpen} onClose={() => setEditOpen(false)} /></div>;
}

function ProfileHeader({ currentUser, bio, location, joined, onEdit }: { currentUser: import('@/types').User; bio: string; location: string; joined: string; onEdit: () => void }) {
  return <Card variant="highlighted" className="relative overflow-hidden p-xl sm:p-2xl"><div className="relative flex flex-col gap-lg sm:flex-row sm:items-center"><Avatar src={currentUser.avatarReference} character={currentUser.character} alt={currentUser.displayName} size="3xl" /><div className="min-w-0 flex-1"><p className="font-naskh text-caption text-action-brand">میرا ڈیرہ</p><h1 className="mt-xs font-urdu text-display-small font-bold text-primary">{currentUser.displayName}</h1><p className="mt-sm font-naskh text-body leading-loose text-secondary">{bio || 'اپنی بیٹھک کے لیے ایک چھوٹا سا تعارف لکھیں۔'}</p><div className="mt-md flex flex-wrap gap-md font-naskh text-body-small text-subtle"><span>{location || 'علاقہ ظاہر نہیں'}</span><span>·</span><span>بیٹھک میں شمولیت: {joined}</span></div></div><Button variant="outline" onClick={onEdit} startIcon={<UserRound aria-hidden="true" className="h-4 w-4" />}>اپنی پہچان بدلیں</Button></div></Card>;
}

function ProfileStatistics({ posts, comments, teaBalance, rank }: { posts: number; comments: number; teaBalance: number; rank?: number }) {
  return <section className="grid gap-md sm:grid-cols-2 xl:grid-cols-4" aria-label="میری بیٹھک کے اعداد و شمار"><StatCard label="میری باتیں" value={posts} icon={<BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />} /><StatCard label="میرے تبصرے" value={comments} icon={<UserRound aria-hidden="true" className="h-5 w-5" />} /><Link to={APP_PATHS.wallet}><StatCard label="پیالیاں" value={teaBalance} icon={<WalletCards aria-hidden="true" className="h-5 w-5" />} /></Link><StatCard label="میرا مقام" value={rank ? `درجہ ${rank}` : 'ابھی کوئی مقام نہیں'} icon={<Trophy aria-hidden="true" className="h-5 w-5" />} /></section>;
}

function StatCard({ label, value, icon }: { label: string; value: number | string; icon: ReactNode }) {
  return <Card variant="outlined" className="flex min-h-28 items-center gap-md p-lg"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-status-subtle-warning text-status-warning">{icon}</span><div className="min-w-0"><p className="font-naskh text-body-small text-subtle">{label}</p><p className="mt-xs truncate font-urdu text-title-large font-semibold text-primary"><span dir={typeof value === 'number' ? 'ltr' : undefined}>{value}</span></p></div></Card>;
}

function ProfileQuickActions() {
  const actions = [[APP_PATHS.wallet, 'پیالیوں کا حساب', WalletCards], [APP_PATHS.saved, 'محفوظ شدہ باتیں', Bookmark], [APP_PATHS.settings, 'ترتیبات', Settings], [APP_PATHS.leaderboard, 'ٹاپ گپ باز', Trophy]] as const;
  return <div className="flex flex-wrap gap-sm">{actions.map(([to, label, Icon]) => <Link key={to} to={to} className="focus-ring inline-flex min-h-10 items-center gap-sm rounded-md border border-border bg-surface px-md py-sm font-naskh text-body-small text-secondary hover:border-focus hover:bg-muted"><Icon aria-hidden="true" className="h-4 w-4 text-action-brand" />{label}</Link>)}</div>;
}

function MyComments({ comments, posts }: { comments: import('@/types').Comment[]; posts: import('@/types').Post[] }) {
  const postsById = new Map(posts.map((post) => [post.id, post]));
  if (comments.length === 0) return <section id="comments-panel" role="tabpanel" aria-label="میرے تبصرے"><EmptyState heading="ابھی آپ نے کسی بات پر رائے نہیں دی۔" description="بیٹھک میں اپنی رائے بھی ضرور شامل کریں۔" action={<Button onClick={() => window.location.assign(APP_PATHS.home)}>باتیں دیکھیں</Button>} /></section>;
  return <section id="comments-panel" role="tabpanel" aria-label="میرے تبصرے" className="space-y-md">{comments.map((comment) => { const post = postsById.get(comment.postId); if (!post) return null; return <Card key={comment.id} variant="outlined" className="p-lg"><p className="font-naskh text-body leading-loose text-primary">{comment.content}</p><div className="mt-md flex flex-wrap items-center justify-between gap-sm"><Link to={`${APP_PATHS.post(post.id)}#comments`} className="focus-ring rounded-sm font-naskh text-body-small font-semibold text-action-primary hover:underline">{post.title}</Link><time dateTime={comment.createdAt} className="font-naskh text-caption text-subtle">{formatRelativeTime(comment.createdAt)}</time></div></Card>; })}</section>;
}

function SavedPreview({ saved, posts, count }: { saved: import('@/types').SavedPost[]; posts: import('@/types').Post[]; count: number }) {
  const postsById = new Map(posts.map((post) => [post.id, post]));
  return <section id="saved-panel" role="tabpanel" aria-label="محفوظ شدہ"><Card variant="outlined" className="p-xl"><div className="flex flex-wrap items-center justify-between gap-md"><div><h2 className="font-urdu text-heading-2 font-semibold text-primary">سنبھال کر رکھی ہوئی باتیں</h2><p className="mt-sm font-naskh text-body-small text-subtle"><span dir="ltr">{count}</span> باتیں محفوظ ہیں۔</p></div><Link to={APP_PATHS.saved} className="focus-ring rounded-md bg-action-primary px-lg py-sm font-naskh text-body-small font-semibold text-on-primary">تمام محفوظ شدہ باتیں دیکھیں</Link></div>{saved.length === 0 ? <p className="mt-xl font-naskh text-body-small text-subtle">ابھی کوئی محفوظ شدہ بات نہیں۔</p> : <div className="mt-xl space-y-sm">{saved.slice(0, 3).map((record) => { const post = postsById.get(record.postId); return post ? <Link key={post.id} to={APP_PATHS.post(post.id)} className="focus-ring block rounded-md border border-border p-md hover:bg-muted"><span className="block font-urdu text-title-large font-semibold text-primary">{post.title}</span><span className="mt-xs block font-naskh text-caption text-subtle">محفوظ {formatRelativeTime(record.savedAt)}</span></Link> : null; })}</div>}</Card></section>;
}

export function PublicProfilePage() {
  const { userId = '' } = useParams<{ userId: string }>();
  const { availablePosts, currentUserId, getUserById, isHidden } = useBaithak();
  if (userId === currentUserId) return <Navigate to={APP_PATHS.profile} replace />;
  const user = getUserById(userId);
  if (!user) return <EmptyState heading="یہ گپ باز کہیں نہیں ملا۔" description="شاید یہ نام بیٹھک میں ابھی شامل نہیں ہوا۔" action={<Button onClick={() => window.location.assign(APP_PATHS.home)}>صحن میں واپس جائیں</Button>} />;
  const posts = availablePosts.filter((post) => post.authorId === userId && !post.anonymous && !isHidden(post.id));
  return <div className="space-y-xl"><Card variant="highlighted" className="p-xl sm:p-2xl"><div className="flex flex-col gap-lg sm:flex-row sm:items-center"><Avatar src={user.avatarReference} character={user.character} alt={user.displayName} size="2xl" /><div><p className="font-naskh text-caption text-action-brand">بیٹھک کا گپ باز</p><h1 className="mt-xs font-urdu text-display-small font-bold text-primary">{user.displayName}</h1><p className="mt-sm font-naskh text-body leading-loose text-secondary">{user.bio || 'بیٹھک میں اپنی باتیں بانٹنے والا۔'}</p></div></div></Card><section className="grid gap-md sm:grid-cols-2"><StatCard label="دستیاب باتیں" value={posts.length} icon={<BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />} /><StatCard label="عوامی شناخت" value="گپ باز" icon={<UserRound aria-hidden="true" className="h-5 w-5" />} /></section><GossipFeed posts={posts} allPostsCount={posts.length} users={[]} filters={{ sort: 'latest', classification: 'all', location: 'all', lockedOnly: false }} onResetFilters={() => undefined} onResetLocation={() => undefined} emptyRoomState={{ heading: 'ابھی اس گپ باز نے کوئی بات نہیں سنائی۔', description: 'بیٹھک میں شاید جلد کوئی نئی بات آئے۔' }} sectionTitle="عوامی باتیں" /></div>;
}

