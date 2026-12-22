'use client';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';
import Transactions from '@/components/Transactions';
import { Stat } from '@/components/ui';
import { taka } from '@/lib/format';

export default function Page() {
  return (
    <Load path="/manager/payments" title="Payments and revenue">
      {({ payments, awaiting, stats }) => (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat title="Total received" value={taka(stats.revenue)} />
            <Stat title="Pending from customers" value={taka(stats.awaitingAmount)} />
          </div>
          <Transactions rows={payments} />
          <h2 className="text-xl">Completed, awaiting payment</h2>
          <BookingTable rows={awaiting} base="/dashboard/manager/bookings" showCustomer />
        </>
      )}
    </Load>
  );
}
