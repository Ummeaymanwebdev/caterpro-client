'use client';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';

export default function Page() {
  return (
    <Load path="/manager/bookings" title="Booking requests">
      {(rows) => <BookingTable rows={rows} base="/dashboard/manager/bookings" showCustomer />}
    </Load>
  );
}
