'use client';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';
import { Stat } from '@/components/ui';
import Charts from '@/components/Charts';
import { taka } from '@/lib/format';

export default function Page() {
  return (
    <Load path="/customer/overview" title="Overview">
      {(s) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <Stat title="Total bookings" value={s.totalBookings} />
            <Stat title="Pending requests" value={s.pending} />
            <Stat title="Confirmed" value={s.confirmed} />
            <Stat title="Completed events" value={s.completed} />
            <Stat title="Total paid" value={taka(s.totalPaid)} />
          </div>
          <Charts stats={s} />
          <h2 className="text-xl">Recent bookings</h2>
          <BookingTable rows={s.recent} base="/dashboard/customer/bookings" />
        </>
      )}
    </Load>
  );
}
