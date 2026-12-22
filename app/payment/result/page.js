import Link from 'next/link';

export const metadata = { title: 'Payment status' };

const TEXT = {
  success: ['Payment successful', 'Your payment was verified. Thank you!'],
  fail: ['Payment failed', 'No money was recorded. You can try again from your booking.'],
  cancel: ['Payment cancelled', 'You cancelled the payment.'],
  unverified: ['Payment not verified', 'We could not verify this payment. Check your booking before retrying.'],
};

export default async function Result({ searchParams }) {
  const { status, tran } = await searchParams;
  const [title, text] = TEXT[status] || TEXT.unverified;
  return (
    <div className="wrap py-24 text-center">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-3">{text}</p>
      {tran && <p className="mt-1 text-sm opacity-60">Transaction: {tran}</p>}
      <Link href="/dashboard/customer/bookings" className="btn btn-primary mt-6">My bookings</Link>
    </div>
  );
}
