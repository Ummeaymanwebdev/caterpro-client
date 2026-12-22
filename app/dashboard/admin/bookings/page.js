'use client';
import { useState } from 'react';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';
import { useApi } from '@/lib/api';
import { label } from '@/lib/format';

const BLANK = { search: '', managerId: '', eventDate: '', paymentStatus: '', status: '' };

export default function Page() {
  const [f, setF] = useState(BLANK);
  const managers = useApi('/admin/users?role=manager&limit=50', true);
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const select = (key, all, options) => (
    <select className="select w-full" aria-label={all} value={f[key]} onChange={set(key)}>
      <option value="">{all}</option>
      {options.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
    </select>
  );
  const list = (values) => values.map((v) => [v, label(v)]);
  return (
    <>
      <h1 className="text-2xl">All bookings</h1>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-6">
        <input className="input w-full" placeholder="Customer name" value={f.search} onChange={set('search')} />
        {select('managerId', 'All managers', (managers.data?.items || []).map((m) => [m._id, m.name]))}
        <input type="date" aria-label="Event date" className="input w-full" value={f.eventDate} onChange={set('eventDate')} />
        {select('status', 'Any status', list(['pending', 'confirmed', 'preparation', 'in_progress', 'completed', 'rejected', 'cancelled']))}
        {select('paymentStatus', 'Any payment', list(['unpaid', 'pending', 'paid', 'failed', 'refunded']))}
        <button className="btn" onClick={() => setF(BLANK)}>Clear</button>
      </div>
      <Load path={`/admin/bookings?${new URLSearchParams(f)}`}>
        {(rows) => <BookingTable rows={rows} base="/dashboard/admin/bookings" showCustomer />}
      </Load>
    </>
  );
}
