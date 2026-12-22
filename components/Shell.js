'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import { api, useApi } from '@/lib/api';
import { useSession } from '@/lib/auth-client';
import { label } from '@/lib/format';
import { logout } from './Navbar';
import { Spinner } from './ui';

const NAV = {
  customer: ['', 'packages', 'bookings', 'profile'],
  manager: ['', 'packages', 'bookings', 'events', 'payments', 'profile'],
  admin: ['', 'managers', 'customers', 'packages', 'categories', 'bookings', 'transactions'],
};
const NAMES = { '': 'Overview', bookings: 'Bookings', packages: 'Packages' };

function Notifications() {
  const { data, reload } = useApi('/account/notifications', true);
  const unread = data?.filter((n) => !n.read).length || 0;
  const read = () => unread && api('/account/notifications/read', { method: 'PATCH', auth: true }).then(reload).catch(() => {});
  return (
    <div className="dropdown dropdown-end">
      <button tabIndex={0} className="btn btn-ghost btn-sm" onFocus={reload} onBlur={read} aria-label="Notifications">
        <Bell size={18} />{unread > 0 && <span className="badge badge-accent badge-xs">{unread}</span>}
      </button>
      <ul tabIndex={0} className="dropdown-content card-box z-30 mt-2 max-h-80 w-72 overflow-y-auto p-2">
        {!data?.length && <li className="p-3 text-sm opacity-60">No notifications yet</li>}
        {data?.map((n) => (
          <li key={n._id} className={`rounded-lg p-2 text-sm ${n.read ? '' : 'bg-base-200'}`}>
            <Link href={n.link || '#'}><strong>{n.title}</strong><br />{n.message}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Shell({ role, children }) {
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { data, isPending } = useSession();
  const user = data?.user;

  // wait for the session before deciding, so a refresh never bounces to login
  useEffect(() => {
    if (isPending) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(path)}`);
    else if (user.role !== role) router.replace('/unauthorized');
  }, [isPending, user, role, path, router]);

  if (isPending || user?.role !== role) return <Spinner />;
  const base = `/dashboard/${role}`;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-base-200 lg:flex-row">
      <aside className="bg-primary p-4 text-primary-content lg:w-60 lg:shrink-0">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {user.image ? <img src={user.image} alt="" referrerPolicy="no-referrer" className="size-10 rounded-full object-cover" />
              : <span className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-content">{user.name[0]}</span>}
            <div className="min-w-0"><p className="truncate font-semibold">{user.name}</p><p className="text-xs opacity-70">{label(role)}</p></div>
          </div>
          <button className="btn btn-ghost btn-sm lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle sidebar"><Menu size={20} /></button>
        </div>
        <nav className={`${open ? 'block' : 'hidden'} mt-6 space-y-1 lg:block`}>
          {NAV[role].map((slug) => {
            const href = slug ? `${base}/${slug}` : base;
            const active = slug ? path.startsWith(href) : path === base;
            return (
              <Link key={slug} href={href} onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm ${active ? 'bg-secondary font-semibold text-secondary-content' : 'hover:bg-white/10'}`}>
                {NAMES[slug] || label(slug)}
              </Link>
            );
          })}
          <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">Logout</button>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-base-300 bg-base-100 px-5 py-3">
          <p className="font-display text-lg">{label(role)} dashboard</p>
          <Notifications />
        </header>
        <div className="space-y-6 p-4 pb-24 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
