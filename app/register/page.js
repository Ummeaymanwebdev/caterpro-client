import { Suspense } from 'react';
import AuthForm from '@/components/AuthForm';
import { Spinner } from '@/components/ui';

export const metadata = { title: 'Register' };

export default function Page() {
  return <Suspense fallback={<Spinner />}><AuthForm mode="register" /></Suspense>;
}
