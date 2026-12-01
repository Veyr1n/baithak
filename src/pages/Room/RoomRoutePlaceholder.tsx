import { useParams } from 'react-router-dom';

import { GOSSIP_ROOMS } from '@/constants/room-config';
import PlaceholderPage from '@/components/shared/PlaceholderPage';

export default function RoomRoutePlaceholder() {
  const { roomId } = useParams<{ roomId: string }>();
  const room = GOSSIP_ROOMS.find((item) => item.id === roomId);

  if (!room) {
    return <PlaceholderPage title="یہ کمرہ نہیں ملا" description="براہِ کرم بیٹھک کے کسی موجودہ کمرے کا انتخاب کریں۔" />;
  }

  return <PlaceholderPage title={room.title} description="اس کمرے کی باتیں جلد سجنے والی ہیں۔" />;
}
