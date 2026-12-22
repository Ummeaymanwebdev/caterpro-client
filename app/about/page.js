import Link from 'next/link';
import { img } from '@/lib/images';

export const metadata = { title: 'About Us' };

export default function About() {
  return (
    <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2">
      <img src={img.chef} alt="Catering buffet" className="aspect-[4/5] w-full rounded-t-full object-cover" />
      <div className="space-y-4">
        <p className="eyebrow">Our story</p>
        <h1 className="text-4xl">One table for customers and caterers</h1>
        <p>Booking food for an event usually means many phone calls, unclear prices and lost messages. CaterPro brings discovery, booking, event tracking and payment into one place.</p>
        <p>Every package shows its full menu and a fixed price per person. Caterers accept requests based on availability, and customers pay only after the service is delivered.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Catering partners are authorized by an administrator</li>
          <li>No hidden charges, negotiation or advance payment</li>
          <li>Every booking has a visible progress timeline</li>
        </ul>
        <Link href="/packages" className="btn btn-primary">Explore packages</Link>
      </div>
    </div>
  );
}
