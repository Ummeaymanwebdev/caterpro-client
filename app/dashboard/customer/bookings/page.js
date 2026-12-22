'use client';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';
import { Badge, DataTable } from '@/components/ui';
import { day, taka } from '@/lib/format';

export default function Page() {
  return (
    <>
      <Load path="/customer/bookings" title="My bookings">
        {(rows) => <BookingTable rows={rows} base="/dashboard/customer/bookings" />}
      </Load>
      <Load path="/customer/payments" title="Payment history">
        {(rows) => (
          <DataTable rows={rows} empty="No payments yet" columns={[
            ['Transaction', (t) => <span className="text-xs">{t.tranId}</span>],
            ['Package', (t) => t.packageName],
            ['Amount', (t) => taka(t.amount)],
            ['Method', (t) => t.method],
            ['Date', (t) => day(t.createdAt)],
            ['Status', (t) => <Badge value={t.status} />],
          ]} />
        )}
      </Load>
    </>
  );
}
