'use client';
import Link from 'next/link';

export default function Error({ reset }) {
  return (
    <div className="wrap py-28 text-center">
      <h1 className="text-3xl">Something went wrong</h1>
      <p className="mt-2 opacity-70">An unexpected error happened. Please try again.</p>
      <div className="mt-6 flex justify-center gap-3">
        <button className="btn" onClick={reset}>Try again</button>
        <Link href="/" className="btn btn-primary">Home</Link>
      </div>
    </div>
  );
}
