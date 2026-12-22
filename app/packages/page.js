import { Suspense } from 'react';
import PackageBrowser from '@/components/PackageBrowser';
import { Spinner } from '@/components/ui';

export const metadata = { title: 'Catering Services' };

export default function Page() {
  return (
    <div className="wrap py-12">
      <p className="eyebrow">The menu book</p>
      <h1 className="mb-8 mt-2 text-4xl">All catering packages</h1>
      <Suspense fallback={<Spinner />}><PackageBrowser /></Suspense>
    </div>
  );
}
