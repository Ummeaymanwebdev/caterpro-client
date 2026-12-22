import { Suspense } from 'react';
import AuthForm from '@/components/AuthForm';
import { Spinner } from '@/components/ui';

export const metadata = { title: 'Login' };

export default function Page() {
  return <Suspense fallback={<Spinner />}><AuthForm mode="login" /></Suspense>;
}
