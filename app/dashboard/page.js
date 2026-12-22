'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Spinner } from '@/components/ui';
import { useSession } from '@/lib/auth-client';

export default function DashboardIndex() {
  const router = useRouter();
  const { data, isPending } = useSession();
  useEffect(() => {
    if (!isPending) router.replace(data ? `/dashboard/${data.user.role}` : '/login?next=/dashboard');
  }, [data, isPending, router]);
  return <Spinner />;
}
