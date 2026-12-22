import Link from 'next/link';
import { day, paymentLabel, taka } from '@/lib/format';
import { Badge, DataTable } from './ui';

export default function BookingTable({ rows, base, showCustomer }) {
  return (
    <DataTable rows={rows} search={['customerName', 'eventType', 'location', 'status', 'eventDate']}
      empty="No bookings yet" columns={[
        ...(showCustomer ? [['Customer', (b) => b.customerName]] : []),
        ['Package', (b) => b.package.name],
        ['Event', (b) => <>{b.eventType}<br /><span className="text-xs opacity-60">{b.location}</span></>],
        ['Date', (b) => day(b.eventDate)],
        ['Guests', (b) => b.guests],
        ['Total', (b) => taka(b.totalAmount)],
        ['Status', (b) => <Badge value={b.status} />],
        ['Payment', (b) => <Badge value={paymentLabel(b)} />],
        ['', (b) => <Link className="btn btn-xs" href={`${base}/${b._id}`}>Details</Link>],
      ]} />
  );
}
