import { Link } from 'react-router-dom';

import { APP_PATHS } from '@/constants/navigation';
import { GOSSIP_ROOMS } from '@/constants/room-config';
import { useBaithak } from '@/hooks/useBaithak';
import { Card } from '@/components/ui/Card';

export function RelatedStories({ post }: { post: import('@/types').Post }) {
  const { availablePosts, isHidden } = useBaithak();
  const related = availablePosts.filter((candidate) => candidate.id !== post.id && !isHidden(candidate.id)).map((candidate) => {
    const sameRoom = candidate.roomId === post.roomId;
    const sameSubcategory = Boolean(candidate.subcategoryId && candidate.subcategoryId === post.subcategoryId);
    const sharedTags = (candidate.tags ?? []).filter((tag) => (post.tags ?? []).includes(tag)).length;
    return { candidate, score: (sameRoom ? 30 : 0) + (sameSubcategory ? 20 : 0) + sharedTags * 5 };
  }).filter((item) => item.score > 0).sort((first, second) => second.score - first.score || second.candidate.createdAt.localeCompare(first.candidate.createdAt)).slice(0, 3);
  if (related.length === 0) return null;
  return <section aria-labelledby="related-stories-title"><h2 id="related-stories-title" className="font-urdu text-heading-2 font-semibold text-primary">ملتی جلتی باتیں</h2><div className="mt-lg grid gap-md md:grid-cols-3">{related.map(({ candidate }) => <Card key={candidate.id} variant="outlined" className="p-lg"><p className="font-naskh text-caption text-subtle">{GOSSIP_ROOMS.find((room) => room.id === candidate.roomId)?.title ?? 'متفرق'}</p><Link to={APP_PATHS.post(candidate.id)} className="focus-ring mt-sm block rounded-sm font-urdu text-title-large font-semibold text-primary hover:text-action-primary">{candidate.title}</Link><p className="mt-md font-naskh text-caption text-subtle">{candidate.isLocked ? 'اندر کی بات' : candidate.excerpt ?? candidate.content.slice(0, 90)}</p></Card>)}</div></section>;
}
