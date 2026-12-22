'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import MenuList from '@/components/MenuList';
import { ErrorBox, Spinner } from '@/components/ui';
import { useApi } from '@/lib/api';
import { taka } from '@/lib/format';

export default function PackageDetails() {
  const { id } = useParams();
  const { data: p, loading, error, reload } = useApi(`/packages/${id}`);
  const [shown, setShown] = useState(0);
  if (error) return <div className="wrap py-10"><ErrorBox message={error} retry={reload} /></div>;
  if (loading || !p) return <Spinner />;

  return (
    <div className="wrap space-y-12 py-10">
      <section className="grid gap-8 lg:grid-cols-2">
        <div>
          <img src={p.images[shown]} alt={p.name} className="aspect-[4/3] w-full rounded-box object-cover" />
          <div className="mt-3 flex gap-2">
            {p.images.length > 1 && p.images.map((src, i) => (
              <button key={src} onClick={() => setShown(i)} aria-label={`Image ${i + 1}`}>
                <img src={src} alt="" className={`size-16 rounded-lg object-cover ${i === shown ? 'ring-2 ring-secondary' : ''}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <p className="eyebrow">{p.categoryName}</p>
          <h1 className="text-4xl">{p.name}</h1>
          <p className="opacity-80">{p.description}</p>
          <p><span className="font-display text-4xl text-primary">{taka(p.pricePerPerson)}</span> per person</p>
          <p className="text-sm font-semibold">Minimum {p.minGuests} guests</p>
          <Link href={`/packages/${id}/book`} className="btn btn-primary">Book This Package</Link>
          <div className="card-box p-4 text-sm">
            <p className="font-semibold">{p.business?.businessName || p.manager?.name}</p>
            <p className="opacity-70">{p.business?.description}</p>
            <p>{[p.business?.address, p.business?.contact].filter(Boolean).join(' · ')}</p>
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl">What is on the menu</h2>
        <MenuList menu={p.menu} />
      </section>
      {p.info && <section><h2 className="mb-2 text-2xl">Additional information</h2><p className="whitespace-pre-line">{p.info}</p></section>}
      {p.reviews.length > 0 && (
        <section>
          <h2 className="mb-4 text-2xl">Reviews</h2>
          {p.reviews.map((r) => (
            <div key={r._id} className="border-b border-base-300 py-3">
              <p><span className="text-secondary">{'★'.repeat(r.rating)}</span> <strong>{r.customerName}</strong></p>
              <p className="text-sm">{r.comment}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
