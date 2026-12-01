import { GOSSIP_ROOMS } from '@/constants/room-config';
import type { PostFormValues } from '@/utils/postValidation';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';

export function PostFormPreview({ values, displayName, character }: { values: PostFormValues; displayName: string; character: 'چھوٹی آپا' | 'نیلا طوطا' | 'بڑا بزرگ' | 'چائے والا' | 'محلے کی خالہ' | 'خاموش جاسوس' }) {
  const room = GOSSIP_ROOMS.find((candidate) => candidate.id === values.roomId);
  const subcategory = room?.subcategories.find((candidate) => candidate.id === values.subcategoryId)?.label;
  const authorName = values.anonymous ? 'گمنام گپ باز' : displayName;

  return (
    <Card as="article" variant="elevated" className="p-lg sm:p-xl">
      <div className="flex items-center gap-sm font-naskh text-caption text-subtle"><Avatar character={character} anonymous={values.anonymous} alt={authorName} size="sm" /><span className="font-semibold text-secondary">{authorName}</span><span aria-hidden="true">·</span><span>{room?.title}</span>{subcategory && <><span aria-hidden="true">·</span><span>{subcategory}</span></>}</div>
      <div className="mt-md flex flex-wrap gap-xs"><StatusBadge kind={values.classification} /><StatusBadge kind="new" label="نئی بات" /></div>
      <h3 className="mt-md font-urdu text-heading-2 font-semibold text-primary">{values.title.trim() || 'آخر ہوا کیا؟'}</h3>
      <p className="mt-lg whitespace-pre-line font-naskh text-body leading-loose text-secondary">{values.content.trim() || 'ہوا کچھ یوں کہ...'}</p>
      {values.optionalImage && <img src={values.optionalImage} alt="پیش نظارہ تصویر" className="mt-lg max-h-72 w-full rounded-md object-contain" />}
      {(values.city || values.province) && <p className="mt-lg font-naskh text-body-small text-subtle">مقام: {values.city || values.province}</p>}
      <p className="mt-lg border-t border-border pt-lg font-naskh text-caption text-subtle">یہ صرف پیش نظارہ ہے؛ اس میں ووٹ، تبصرہ یا bookmark شامل نہیں ہوں گے۔</p>
    </Card>
  );
}
