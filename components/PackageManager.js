'use client';
import { useState } from 'react';
import { useApi } from '@/lib/api';
import { act } from '@/lib/act';
import { taka } from '@/lib/format';
import Load from './Load';
import MenuList from './MenuList';
import PackageForm from './PackageForm';
import { Badge, ConfirmButton, Empty } from './ui';

export default function PackageManager({ role }) {
  const admin = role === 'admin';
  const [editing, setEditing] = useState(null); // 'new' or a package
  const [menuOf, setMenuOf] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const categories = useApi('/categories');
  const path = `/${role}/packages?page=${page}&search=${encodeURIComponent(search)}&category=${category}`;

  return (
    <Load path={path} title={admin ? 'All packages' : 'My packages'}>
      {(data, reload) => {
        const save = async (body) => {
          const isNew = editing === 'new';
          const ok = await act(`/${role}/packages${isNew ? '' : `/${editing._id}`}`,
            { method: isNew ? 'POST' : 'PUT', body }, 'Package saved', reload);
          if (ok) setEditing(null);
        };
        if (editing) return <PackageForm initial={editing === 'new' ? null : editing} onSave={save} onCancel={() => setEditing(null)} />;
        const patch = (p, body) => act(`/admin/packages/${p._id}`, { method: 'PATCH', body }, 'Updated', reload);
        return (
          <>
            <div className="flex flex-wrap justify-between gap-2">
              <input className="input max-w-xs" placeholder="Search by name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
              <select className="select max-w-xs" aria-label="Category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
                <option value="">All categories</option>
                {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              {!admin && <button className="btn btn-primary" onClick={() => setEditing('new')}>+ Create package</button>}
            </div>
            {!data.items.length && <Empty title="No packages found" />}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.items.map((p) => (
                <div key={p._id} className="card-box flex h-full flex-col overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="aspect-video w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    <h2 className="text-lg">{p.name}</h2>
                    <p className="text-sm">{p.categoryName} · {taka(p.pricePerPerson)} · min {p.minGuests}</p>
                    <p className="flex gap-1">
                      <Badge value={p.isAvailable ? 'active' : 'inactive'} />
                      {!p.isVisible && <span className="badge badge-sm badge-error">Hidden by admin</span>}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1">
                      <button className="btn btn-xs" onClick={() => setMenuOf(menuOf === p._id ? null : p._id)}>Menu</button>
                      <button className="btn btn-xs" onClick={() => setEditing(p)}>Edit</button>
                      {admin && <>
                        <button className="btn btn-xs" onClick={() => patch(p, { isVisible: !p.isVisible })}>{p.isVisible ? 'Hide' : 'Show'}</button>
                        <button className="btn btn-xs" onClick={() => patch(p, { featured: !p.featured })}>{p.featured ? 'Unfeature' : 'Feature'}</button>
                      </>}
                      <ConfirmButton className="btn btn-xs btn-accent" message={`Delete "${p.name}"? Past bookings keep their records.`}
                        onConfirm={() => act(`/${role}/packages/${p._id}`, { method: 'DELETE' }, 'Package deleted', reload)}>Delete</ConfirmButton>
                    </div>
                  </div>
                  {menuOf === p._id && <div className="border-t border-base-300 p-3 [&>div]:grid-cols-1"><MenuList menu={p.menu} /></div>}
                </div>
              ))}
            </div>
            {data.pages > 1 && (
              <div className="join">{Array.from({ length: data.pages }, (_, i) => (
                <button key={i} className={`btn btn-sm join-item ${page === i + 1 ? 'btn-primary' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
              ))}</div>
            )}
          </>
        );
      }}
    </Load>
  );
}
