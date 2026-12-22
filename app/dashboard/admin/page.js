'use client';
import Charts from '@/components/Charts';
import Load from '@/components/Load';
import { Stat } from '@/components/ui';
import { taka } from '@/lib/format';

export default function Page() {
  return (
    <Load path="/admin/overview" title="Platform overview">
      {(s) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Stat title="Customers" value={s.customers} />
            <Stat title="Catering managers" value={s.managers} />
            <Stat title="Catering packages" value={s.packages} />
            <Stat title="Total bookings" value={s.totalBookings} />
            <Stat title="Completed events" value={s.completed} />
            <Stat title="Revenue received" value={taka(s.revenue)} />
            <Stat title="Awaiting payment" value={`${s.awaitingCount} (${taka(s.awaitingAmount)})`} />
          </div>
          <Charts stats={s} />
        </>
      )}
    </Load>
  );
}
