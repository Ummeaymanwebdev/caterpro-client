import { Suspense } from 'react';
import PackageBrowser from '@/components/PackageBrowser';
import { Spinner } from '@/components/ui';

export default function Page() {
  return (
    <>
      <h1 className="text-2xl">Explore packages</h1>
      <Suspense fallback={<Spinner />}><PackageBrowser /></Suspense>
    </>
  );
}
