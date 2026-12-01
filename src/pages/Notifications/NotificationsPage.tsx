import { Bell, CheckCheck, ExternalLink, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { useBaithak } from '@/hooks/useBaithak';
import { useToast } from '@/hooks/useToast';
import { formatRelativeTime } from '@/utils/formatRelativeTime';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';

type NotificationFilter = 'all' | 'unread';

export default function NotificationsPage() {
  const { dismissNotification, markAllNotificationsRead, markNotificationRead, notifications, unreadNotifications } = useBaithak();
  const { showToast } = useToast();
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const visibleNotifications = useMemo(() => notifications.filter((notification) => !notification.dismissedAt && (filter === 'all' || !notification.readAt)).sort((first, second) => second.createdAt.localeCompare(first.createdAt)), [filter, notifications]);
  const grouped = useMemo(() => {
    const groups = new Map<string, typeof visibleNotifications>();
    visibleNotifications.forEach((notification) => { const key = notificationGroup(notification.createdAt); groups.set(key, [...(groups.get(key) ?? []), notification]); });
    return [...groups.entries()];
  }, [visibleNotifications]);
  const markAll = () => { if (markAllNotificationsRead()) showToast({ title: 'سب خبریں پڑھ لی گئیں۔', variant: 'success' }); };
  const remove = (id: string) => { if (dismissNotification(id)) showToast({ title: 'اطلاع ہٹا دی گئی۔', variant: 'success' }); };

  return <div className="space-y-xl"><Card variant="highlighted" className="p-xl sm:p-2xl"><div className="flex items-center justify-between gap-lg"><div><p className="font-naskh text-caption text-action-brand">آپ کی بیٹھک</p><h1 className="mt-xs font-urdu text-display-small font-bold text-primary">اطلاعات</h1><p className="mt-sm font-naskh text-body text-secondary">بیٹھک میں آپ کے لیے کیا نیا ہے؟</p></div><Bell aria-hidden="true" className="h-12 w-12 text-action-brand" /></div><p className="mt-lg font-naskh text-body-small font-semibold text-action-primary">{unreadNotifications > 0 ? `${unreadNotifications} نئی اطلاعات` : 'کوئی نئی اطلاع نہیں'}</p></Card><Card variant="elevated"><CardHeader><div className="flex flex-wrap items-center justify-between gap-md"><div className="flex flex-wrap gap-sm"><FilterChip selected={filter === 'all'} onClick={() => setFilter('all')}>تمام</FilterChip><FilterChip selected={filter === 'unread'} onClick={() => setFilter('unread')}>نئی</FilterChip></div><Button variant="ghost" size="small" disabled={unreadNotifications === 0} onClick={markAll} startIcon={<CheckCheck aria-hidden="true" className="h-4 w-4" />}>سب پڑھ لیا</Button></div></CardHeader><CardContent>{grouped.length === 0 ? <EmptyState heading={filter === 'unread' ? 'سب خبریں پڑھ لیں!' : 'ابھی کوئی نئی خبر نہیں۔'} description={filter === 'unread' ? 'اب آرام سے چائے پئیں۔' : 'بیٹھک میں کچھ نیا ہو گا تو یہاں پتا چل جائے گا۔'} illustration={<Bell aria-hidden="true" className="h-8 w-8" />} /> : <div className="space-y-xl">{grouped.map(([group, items]) => <section key={group} aria-labelledby={`notification-group-${group}`}><h2 id={`notification-group-${group}`} className="mb-sm font-urdu text-heading-3 font-semibold text-primary">{group}</h2><div className="divide-y divide-border">{items.map((notification) => <NotificationCard key={notification.id} notification={notification} onRead={() => markNotificationRead(notification.id)} onRemove={() => remove(notification.id)} />)}</div></section>)}</div>}</CardContent></Card></div>;
}

function NotificationCard({ notification, onRead, onRemove }: { notification: import('@/types').Notification; onRead: () => void; onRemove: () => void }) {
  const content = <><span className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${notification.readAt ? 'bg-muted text-subtle' : 'bg-status-subtle-warning text-status-warning'}`}><Bell aria-hidden="true" className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="flex items-start justify-between gap-md"><span className="font-naskh text-body-small font-semibold text-primary">{notification.title}</span>{!notification.readAt && <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-action-secondary" aria-label="نئی اطلاع" />}</span><span className="mt-xs block font-naskh text-body-small leading-loose text-secondary">{notification.message}</span><span className="mt-sm block font-naskh text-caption text-subtle">{formatRelativeTime(notification.createdAt)}</span></span></>;
  return <div className={`flex items-start gap-md p-md ${notification.readAt ? '' : 'rounded-md bg-status-subtle-warning/40'}`}>{notification.targetUrl ? <Link to={notification.targetUrl} className="focus-ring flex min-w-0 flex-1 items-start gap-md rounded-sm" onClick={onRead}>{content}</Link> : <button type="button" className="focus-ring flex min-w-0 flex-1 items-start gap-md rounded-sm text-start" onClick={onRead}>{content}</button>}<button type="button" className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-subtle hover:bg-muted" aria-label="اطلاع ہٹائیں" title="اطلاع ہٹائیں" onClick={onRemove}><Trash2 aria-hidden="true" className="h-4 w-4" /></button><ExternalLink aria-hidden="true" className="mt-2 hidden h-4 w-4 shrink-0 text-subtle sm:block" /></div>;
}

function notificationGroup(createdAt: string) {
  const date = new Date(createdAt);
  const today = new Date();
  const dayDifference = Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() - new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()) / 86_400_000);
  if (dayDifference === 0) return 'آج';
  if (dayDifference === 1) return 'گزشتہ روز';
  if (dayDifference < 7) return 'اس ہفتے';
  return 'پرانی اطلاعات';
}
