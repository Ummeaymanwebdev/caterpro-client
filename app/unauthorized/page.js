import Link from 'next/link';

export const metadata = { title: 'Unauthorized' };

export default function Unauthorized() {
  return (
    <div className="wrap py-28 text-center">
      <p className="font-display text-7xl text-accent">403</p>
      <h1 className="mt-2 text-3xl">This kitchen is staff only</h1>
      <p className="mt-2 opacity-70">Your account does not have access to that page.</p>
      <Link href="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  );
}
