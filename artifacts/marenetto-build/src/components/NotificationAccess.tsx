import { lazy, Suspense } from 'react';
import { useToast } from '@/hooks/use-toast';
const Toaster = lazy(() => import('@/components/ui/toaster').then(module => ({ default: module.Toaster })));
export function NotificationAccess() {
  const { toasts } = useToast();
  if (!toasts.length) return null;
  return <Suspense fallback={<div role="status">{toasts.map(toast => <div key={toast.id}>{toast.title}{toast.description}</div>)}</div>}><Toaster /></Suspense>;
}
