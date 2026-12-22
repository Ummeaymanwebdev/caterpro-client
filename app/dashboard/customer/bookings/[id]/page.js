'use client';
import { useParams } from 'next/navigation';
import BookingDetail from '@/components/BookingDetail';

export default function Page() {
  return <BookingDetail id={useParams().id} role="customer" />;
}
