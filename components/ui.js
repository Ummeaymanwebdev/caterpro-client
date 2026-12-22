'use client';
import Link from 'next/link';
import { useState } from 'react';
import { label } from '@/lib/format';

export const Spinner = () => (
  <div className="grid min-h-60 place-items-center" role="status" aria-label="Loading">
    <span className="loading loading-spinner loading-lg text-primary" />
  </div>
);

export const SkeletonGrid = ({ count = 3 }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {Array.from({ length: count }, (_, i) => <div key={i} className="skeleton h-96" />)}
  </div>
);

export const Empty = ({ title = 'Nothing here yet', children }) => (
  <div className="rounded-box border border-dashed border-base-300 p-10 text-center">
    <p className="font-display text-xl">{title}</p>
    <div className="mt-2 text-sm opacity-70">{children}</div>
  </div>
);

export const ErrorBox = ({ message, retry }) => (
  <div role="alert" className="alert alert-error my-4">
    <span>{message}</span>
    {retry && <button className="btn btn-sm" onClick={retry}>Try again</button>}
    <Link href="/" className="btn btn-sm">Home</Link>
  </div>
);

const TONE = {
  pending: 'badge-warning', confirmed: 'badge-info', preparation: 'badge-info', in_progress: 'badge-info',
  completed: 'badge-success', paid: 'badge-success', rejected: 'badge-error', cancelled: 'badge-error',
  failed: 'badge-error', inactive: 'badge-error', active: 'badge-success', 'Awaiting Payment': 'badge-warning',
};
export const Badge = ({ value }) => (
  <span className={`badge badge-sm whitespace-nowrap ${TONE[value] || TONE[String(value).toLowerCase()] || 'badge-ghost'}`}>
    {label(value)}
  </span>
);

export const Stat = ({ title, value }) => (
  <div className="card-box p-5">
    <p className="text-sm opacity-70">{title}</p>
    <p className="mt-1 font-display text-3xl text-primary">{value}</p>
  </div>
);

export const Field = ({ title, children }) => (
  <label className="block">
    <span className="mb-1 block text-sm font-semibold">{title}</span>
    {children}
  </label>
);

// searchable table that scrolls sideways on small screens
export function DataTable({ columns, rows, search, empty = 'No records found' }) {
  const [q, setQ] = useState('');
  const shown = q && search
    ? rows.filter((r) => search.map((k) => r[k]).join(' ').toLowerCase().includes(q.toLowerCase()))
    : rows;
  return (
    <div className="space-y-3">
      {search && <input className="input w-full max-w-xs" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} />}
      {!shown.length ? <Empty title={empty} /> : (
        <div className="card-box overflow-x-auto">
          <table className="table table-sm min-w-[640px]">
            <thead><tr>{columns.map((c) => <th key={c[0]}>{c[0]}</th>)}</tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r._id} className="hover:bg-base-200">
                  {columns.map(([name, render]) => <td key={name}>{render(r)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function ConfirmButton({ children, message, onConfirm, className = 'btn btn-sm' }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const yes = async () => {
    setBusy(true);
    await onConfirm();
    setBusy(false);
    setOpen(false);
  };
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>{children}</button>
      {open && (
        <div className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box whitespace-normal">
            <h3 className="text-xl">Please confirm</h3>
            <p className="py-3 text-sm">{message}</p>
            <div className="modal-action">
              <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)} disabled={busy}>Keep it</button>
              <button type="button" className="btn btn-accent" onClick={yes} disabled={busy}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : 'Yes, continue'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
