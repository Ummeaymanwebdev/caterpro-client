'use client';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ErrorBox, Field, Spinner } from '@/components/ui';
import { api, useApi } from '@/lib/api';
import { useSession } from '@/lib/auth-client';
import { taka } from '@/lib/format';

export default function BookPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { data: p, error, loading } = useApi(`/packages/${id}`);
  const [guests, setGuests] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isPending && !session) router.replace(`/login?next=/packages/${id}/book`);
  }, [isPending, session, id, router]);

  if (error) return <div className="wrap py-10"><ErrorBox message={error} /></div>;
  if (isPending || !session || loading || !p) return <Spinner />;
  if (session.user.role !== 'customer') {
    return <div className="wrap py-10"><ErrorBox message="Only customer accounts can book packages." /></div>;
  }

  const count = Number(guests) || 0;
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString('en-CA');

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const body = { ...Object.fromEntries(new FormData(e.target)), packageId: id };
      const booking = await api('/customer/bookings', { method: 'POST', body, auth: true });
      toast.success('Booking request submitted');
      router.push(`/dashboard/customer/bookings/${booking._id}`);
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };

  return (
    <div className="wrap grid gap-8 py-10 lg:grid-cols-3">
      <form onSubmit={submit} className="card-box grid gap-4 p-6 sm:grid-cols-2 lg:col-span-2">
        <h1 className="text-3xl sm:col-span-2">Request a booking</h1>
        <Field title="Event type"><input name="eventType" required minLength={3} maxLength={60} className="input w-full" placeholder="Birthday party" /></Field>
        <Field title="Event date"><input type="date" name="eventDate" required min={tomorrow} className="input w-full" /></Field>
        <Field title={`Guests (min ${p.minGuests})`}><input type="number" name="guests" required min={p.minGuests} max={10000} value={guests} onChange={(e) => setGuests(e.target.value)} className="input w-full" /></Field>
        <Field title="Contact phone"><input name="phone" required pattern="\+?[0-9 \-]{10,17}" defaultValue={session.user.phone || ''} className="input w-full" /></Field>
        <div className="sm:col-span-2"><Field title="Event location"><input name="location" required minLength={5} maxLength={200} className="input w-full" /></Field></div>
        <div className="sm:col-span-2"><Field title="Special requirements"><textarea name="notes" maxLength={1000} className="textarea w-full" rows={4} /></Field></div>
        <button className="btn btn-primary sm:col-span-2" disabled={busy}>{busy ? <span className="loading loading-spinner" /> : 'Submit request'}</button>
      </form>
      <aside className="card-box h-fit space-y-3 p-6">
        <img src={p.images[0]} alt={p.name} className="aspect-video w-full rounded-lg object-cover" />
        <h2 className="text-xl">{p.name}</h2>
        <p className="text-sm">{taka(p.pricePerPerson)} × {count || 0} guests</p>
        <p className="font-display text-3xl text-primary">{taka(p.pricePerPerson * count)}</p>
        <p className="text-xs opacity-70">No payment now. You pay after the event is completed.</p>
        <Link href={`/packages/${id}`} className="link text-sm">Review the menu</Link>
      </aside>
    </div>
  );
}
