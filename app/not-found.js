import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <p className="font-display text-8xl text-secondary">404</p>
      <h1 className="mt-2 text-3xl">This dish is not on the menu</h1>
      <Link href="/" className="btn btn-primary mt-6">Back to home</Link>
    </div>
  );
}
