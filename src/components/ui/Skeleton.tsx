import { LoaderCircle } from 'lucide-react';

import { cn } from '@/utils/cn';

export function Spinner({ label = 'چائے بن رہی ہے...', className }: { label?: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-sm font-naskh text-body-small text-subtle', className)} role="status">
      <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
      <span>{label}</span>
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('skeleton-pulse block rounded-sm bg-muted', className)} />;
}

export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-sm" aria-label="مواد لوڈ ہو رہا ہے" role="status">
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={cn('h-4', index === lines - 1 && 'w-2/3')} />
      ))}
    </div>
  );
}

export function AvatarSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  return <Skeleton className={cn('rounded-full', sizeClass)} />;
}

export function CardSkeleton() {
  return (
    <div className="rounded-lg border border-border bg-surface p-xl" aria-label="کارڈ لوڈ ہو رہا ہے" role="status">
      <div className="flex items-center gap-md">
        <AvatarSkeleton />
        <div className="flex-1 space-y-sm">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
      <div className="mt-xl">
        <TextSkeleton lines={3} />
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-lg" aria-label="فہرست لوڈ ہو رہی ہے" role="status">
      {Array.from({ length: count }, (_, index) => <CardSkeleton key={index} />)}
    </div>
  );
}
