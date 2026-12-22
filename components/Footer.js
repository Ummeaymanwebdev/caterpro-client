'use client';
import Link from 'next/link';
import toast from 'react-hot-toast';
import Logo from './Logo';

const SOCIAL = [
  ['Facebook', 'https://facebook.com', 'M14 8h3V4h-3c-3 0-4 2-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9c0-.6.4-1 1-1z'],
  ['X', 'https://x.com', 'M4 3h5l4 5.8L18 3h2l-6 7 7 11h-5l-4.4-6.4L6 21H4l6.6-7.6z'],
  ['LinkedIn', 'https://linkedin.com', 'M4 9h4v11H4zM6 3.5a2.2 2.2 0 110 4.4 2.2 2.2 0 010-4.4zM11 9h4v2c1-3 6-3 6 2v7h-4v-6c0-2-2-2-2 0v6h-4z'],
];

export default function Footer() {
  const subscribe = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success('Thanks! You are on the list.');
  };
  return (
    <footer className="mt-20 bg-neutral text-neutral-content">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm opacity-80">Trusted caterers, clear per-person pricing, and payment only after your event.</p>
          <div className="flex gap-3">
            {SOCIAL.map(([name, href, d]) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="btn btn-circle btn-sm btn-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-bold text-secondary">Quick links</p>
          {[['/', 'Home'], ['/packages', 'Services'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/contact#partner', 'Become a Partner']]
            .map(([h, n]) => <Link key={h} href={h} className="block hover:text-secondary">{n}</Link>)}
        </div>
        <address className="space-y-2 text-sm not-italic">
          <p className="font-bold text-secondary">Contact</p>
          <p>Dhaka, Bangladesh</p>
          <p><a href="mailto:hello@caterpro.example">hello@caterpro.example</a></p>
          <p>+880 1700 000000</p>
        </address>
        <form onSubmit={subscribe} className="space-y-3">
          <p className="text-sm font-bold text-secondary">Newsletter</p>
          <input type="email" required placeholder="Your email" aria-label="Email" className="input w-full text-base-content" />
          <button className="btn btn-secondary w-full">Subscribe</button>
        </form>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs opacity-70">© {new Date().getFullYear()} CaterPro. All rights reserved.</p>
    </footer>
  );
}
