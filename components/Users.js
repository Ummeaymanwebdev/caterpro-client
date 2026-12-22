'use client';
import { useState } from 'react';
import { act } from '@/lib/act';
import { day, taka } from '@/lib/format';
import Load from './Load';
import { Badge, ConfirmButton, DataTable, Spinner } from './ui';
import { useApi } from '@/lib/api';

function Details({ id, close }) {
  const { data } = useApi(`/admin/users/${id}`, true);
  return (
    <div className="modal modal-open" role="dialog">
      <div className="modal-box max-w-2xl text-sm">
        {!data ? <Spinner /> : (
          <>
            <h3 className="text-xl">{data.user.name}</h3>
            <p>{data.user.email} · {data.user.phone || 'no phone'} · joined {day(data.user.createdAt)}</p>
            {data.business && <p className="mt-2"><strong>{data.business.businessName}</strong> {data.business.address}</p>}
            {data.user.role === 'manager' && <>
              <h4 className="mt-3 font-semibold">Packages ({data.packages.length})</h4>
              {data.packages.map((p) => <p key={p._id}>{p.name} · {taka(p.pricePerPerson)}</p>)}
            </>}
            <h4 className="mt-3 font-semibold">Bookings ({data.bookings.length})</h4>
            {data.bookings.map((b) => <p key={b._id}>{b.package.name} · {day(b.eventDate)} · <Badge value={b.status} /></p>)}
          </>
        )}
        <div className="modal-action"><button className="btn" onClick={close}>Close</button></div>
      </div>
    </div>
  );
}

export default function Users({ role }) {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [view, setView] = useState(null);
  return (
    <>
      <input className="input max-w-xs" placeholder="Search name or email" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      <Load path={`/admin/users?role=${role}&page=${page}&search=${encodeURIComponent(search)}`}>
        {(data, reload) => {
          const patch = (u, body) => act(`/admin/users/${u._id}`, { method: 'PATCH', body }, 'User updated', reload);
          return (
            <>
              <DataTable rows={data.items} empty="No users found" columns={[
                ['Name', (u) => u.name],
                ['Email', (u) => u.email],
                ['Status', (u) => <Badge value={u.status || 'active'} />],
                ['Role', (u) => (
                  <select className="select select-xs" aria-label="Role" value={u.role} onChange={(e) => patch(u, { role: e.target.value })}>
                    <option value="customer">Customer</option><option value="manager">Manager</option><option value="admin">Admin</option>
                  </select>
                )],
                ['', (u) => (
                  <div className="flex gap-1">
                    <button className="btn btn-xs" onClick={() => setView(u._id)}>View</button>
                    <ConfirmButton className="btn btn-xs" message={`${u.status === 'inactive' ? 'Activate' : 'Deactivate'} ${u.name}?`}
                      onConfirm={() => patch(u, { status: u.status === 'inactive' ? 'active' : 'inactive' })}>
                      {u.status === 'inactive' ? 'Activate' : 'Deactivate'}
                    </ConfirmButton>
                  </div>
                )],
              ]} />
              {data.pages > 1 && <div className="join">{Array.from({ length: data.pages }, (_, i) => (
                <button key={i} className={`btn btn-sm join-item ${page === i + 1 ? 'btn-primary' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}</div>}
            </>
          );
        }}
      </Load>
      {view && <Details id={view} close={() => setView(null)} />}
    </>
  );
}
