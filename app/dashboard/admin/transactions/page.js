'use client';
import { useState } from 'react';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';
import Transactions from '@/components/Transactions';
import { Stat } from '@/components/ui';
import { useApi } from '@/lib/api';
import { label, taka } from '@/lib/format';

export default function Page() {
  const [status, setStatus] = useState('');
  const managers = useApi('/admin/users?role=manager&limit=50', true);
  const names = Object.fromEntries((managers.data?.items || []).map((m) => [m._id, m.name]));
  return (
    <>
      <h1 className="text-2xl">Transactions</h1>
      <select className="select" aria-label="Status" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All statuses</option>
        {['paid', 'pending', 'failed', 'refunded'].map((s) => <option key={s} value={s}>{label(s)}</option>)}
      </select>
      <Load path={`/admin/transactions?status=${status}`}>
        {({ items, awaiting, stats }, reload) => (
          <>
            <Stat title="Total platform revenue" value={taka(stats.revenue)} />
            <Transactions rows={items} admin managers={names} reload={reload} />
            <h2 className="text-xl">Completed, awaiting payment</h2>
            <BookingTable rows={awaiting} base="/dashboard/admin/bookings" showCustomer />
          </>
        )}
      </Load>
    </>
  );
}
