import type { NotificationType } from '@/types';

export type LocalNotification = import('@/types').Notification;

const notificationTypes = new Set<NotificationType>(['welcome', 'post-published', 'profile-updated', 'daily-reward', 'milestone-reward', 'achievement', 'story-unlock', 'report-confirmation', 'comment-reply']);

export function normalizeNotifications(value: unknown, userId: string): LocalNotification[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const normalized: Array<LocalNotification | null> = value.map((candidate): LocalNotification | null => {
    if (!candidate || typeof candidate !== 'object') return null;
    const record = candidate as Partial<LocalNotification>;
    const eventId = typeof record.eventId === 'string' ? record.eventId : record.id;
    if (typeof record.id !== 'string' || typeof eventId !== 'string' || record.userId !== userId || !notificationTypes.has(record.type as NotificationType) || typeof record.title !== 'string' || typeof record.message !== 'string' || seen.has(eventId)) return null;
    seen.add(eventId);
    return {
      id: record.id,
      userId,
      type: record.type as NotificationType,
      title: record.title.slice(0, 120),
      message: record.message.slice(0, 300),
      createdAt: typeof record.createdAt === 'string' ? record.createdAt : new Date().toISOString(),
      readAt: typeof record.readAt === 'string' ? record.readAt : null,
      targetUrl: typeof record.targetUrl === 'string' && record.targetUrl.startsWith('/') ? record.targetUrl : undefined,
      eventId,
      dismissedAt: typeof record.dismissedAt === 'string' ? record.dismissedAt : null,
    };
  });
  return normalized.filter((notification): notification is LocalNotification => Boolean(notification)).slice(-100);
}

export function addNotification(notifications: LocalNotification[], notification: Omit<LocalNotification, 'id' | 'userId' | 'readAt' | 'dismissedAt'> & { userId: string }) {
  if (notifications.some((candidate) => candidate.userId === notification.userId && candidate.eventId === notification.eventId)) return notifications;
  const next: LocalNotification = { ...notification, id: `notification-${notification.userId}-${notification.eventId}`, readAt: null, dismissedAt: null };
  return [...notifications, next].slice(-100);
}
