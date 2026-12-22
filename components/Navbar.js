'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Menu, X } from 'lucide-react';
import { authClient, useSession } from '@/lib/auth-client';
import Logo from './Logo';

// shared size and weight for Login, Register and Book Now
const BTN = 'btn btn-sm h-10 px-2 text-sm font-bold rounded-full sm:w-28 sm:text-base';

const LINKS = [['/', 'Home'], ['/packages', 'Catering Services'], ['/about', 'About Us'], ['/contact', 'Contact']];

export async function logout() {
  const { error } = await authClient.signOut();
  if (error) return toast.error('Could not log out');
  window.location.href = '/';
}

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { data, isPending } = useSession();
  const user = data?.user;
  const links = LINKS.map(([href, name]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)}
      className={`text-lg font-bold hover:text-accent ${path === href ? 'text-accent' : ''}`}>{name}</Link>
  ));

  return (
    <>
      <div className="bg-neutral text-neutral-content">
        <p className="wrap py-2 text-center text-xs sm:text-left">Book today, pay only after your event is completed.</p>
      </div>
    <header className="font-display sticky top-0 z-40 border-b border-base-300 bg-base-100/95 backdrop-blur">
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />
        <div className="hidden gap-7 lg:flex">{links}</div>
        <div className="flex items-center gap-1 sm:gap-2">
          {isPending ? <span className="loading loading-dots" /> : user ? (
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-circle btn-ghost" aria-label="Account menu">
                {user.image
                  ? <img src={user.image} alt={user.name} referrerPolicy="no-referrer" className="size-9 rounded-full object-cover" />
                  : <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-content">{user.name[0]}</span>}
              </button>
              <ul tabIndex={0} className="menu dropdown-content card-box z-50 mt-2 w-52">
                <li className="menu-title truncate">{user.name}</li>
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li><button onClick={logout}>Logout</button></li>
              </ul>
            </div>
          ) : (
            <>
              <Link href="/login" className={`${BTN} btn-outline btn-primary`}>Login</Link>
              <Link href="/register" className={`${BTN} btn-primary`}>Register</Link>
              <Link href="/packages" className={`${BTN} btn-secondary hidden lg:inline-flex`}>Book Now</Link>
            </>
          )}
          <button className="btn btn-ghost btn-sm lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && <div className="wrap flex flex-col gap-4 pb-5 lg:hidden">{links}</div>}
    </header>
    </>
  );
}