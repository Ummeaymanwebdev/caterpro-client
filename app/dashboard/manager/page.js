'use client';
import Charts from '@/components/Charts';
import Load from '@/components/Load';
import { Stat } from '@/components/ui';
import { taka } from '@/lib/format';

export default function Page() {
  return (
    <Load path="/manager/overview" title="Overview">
      {(s) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Stat title="Total packages" value={s.totalPackages} />
            <Stat title="Booking requests" value={s.totalBookings} />
            <Stat title="Confirmed bookings" value={s.confirmed} />
            <Stat title="Completed events" value={s.completed} />
            <Stat title="Total revenue" value={taka(s.revenue)} />
            <Stat title="Completed, awaiting payment" value={s.awaitingCount} />
          </div>
          <h2 className="text-xl">Payment and revenue overview</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat title="Revenue received" value={taka(s.revenue)} />
            <Stat title="Successful transactions" value={s.transactions} />
          </div>
          <Charts stats={s} />
        </>
      )}
    </Load>
  );
}
