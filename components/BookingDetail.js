'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { act } from '@/lib/act';
import { api } from '@/lib/api';
import { day, label, paymentLabel, taka } from '@/lib/format';
import Load from './Load';
import MenuList from './MenuList';
import { Badge, ConfirmButton, Field } from './ui';

const STEPS = ['pending', 'confirmed', 'preparation', 'in_progress', 'completed'];
const NEXT = { confirmed: 'preparation', preparation: 'in_progress', in_progress: 'completed' };

function Pay({ booking }) {
  const [busy, setBusy] = useState(false);
  const pay = async () => {
    setBusy(true);
    try {
      const { url } = await api(`/payments/init/${booking._id}`, { method: 'POST', auth: true });
      window.location.href = url;
    } catch (err) {
      toast.error(err.message);
      setBusy(false);
    }
  };
  return (
    <button className="btn btn-secondary" onClick={pay} disabled={busy}>
      {busy ? <><span className="loading loading-spinner" /> Opening gateway</> : `Pay ${taka(booking.totalAmount)}`}
    </button>
  );
}

function CustomerActions({ b, reload }) {
  const base = `/customer/bookings/${b._id}`;
  const send = async (e, path, body, message) => {
    e.preventDefault();
    await act(path, { method: 'POST', body }, message, reload);
  };
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {b.status === 'pending' && (
          <ConfirmButton className="btn btn-accent" message="Cancel this booking request?"
            onConfirm={() => act(`${base}/cancel`, { method: 'PATCH' }, 'Booking cancelled', reload)}>Cancel request</ConfirmButton>
        )}
        {b.status === 'completed' && !['paid', 'refunded'].includes(b.paymentStatus) && <Pay booking={b} />}
      </div>
      {b.status === 'completed' && !b.review && (
        <form className="card-box space-y-3 p-5" onSubmit={(e) => send(e, '/customer/reviews', { ...Object.fromEntries(new FormData(e.target)), bookingId: b._id }, 'Review submitted')}>
          <h2 className="text-lg">Rate this service</h2>
          <Field title="Rating"><select name="rating" className="select w-full">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select></Field>
          <Field title="Comment"><textarea name="comment" required minLength={10} maxLength={600} className="textarea w-full" /></Field>
          <button className="btn btn-primary">Submit review</button>
        </form>
      )}
      <details className="card-box p-4">
        <summary className="cursor-pointer text-sm font-semibold">Report an issue</summary>
        <form className="mt-3 space-y-3" onSubmit={(e) => send(e, `${base}/report`, Object.fromEntries(new FormData(e.target)), 'Issue reported')}>
          <textarea name="message" required minLength={10} maxLength={600} className="textarea w-full" aria-label="Issue" />
          <button className="btn btn-sm">Send to admin</button>
        </form>
      </details>
    </>
  );
}

function ManagerActions({ b, reload }) {
  const move = (status, message) => act(`/manager/bookings/${b._id}/status`, { method: 'PATCH', body: { status } }, message, reload);
  return (
    <div className="flex flex-wrap gap-2">
      {b.status === 'pending' && <>
        <button className="btn btn-primary" onClick={() => move('confirmed', 'Booking accepted')}>Accept</button>
        <ConfirmButton className="btn btn-accent" message="Reject this booking request?" onConfirm={() => move('rejected', 'Booking rejected')}>Reject</ConfirmButton>
      </>}
      {NEXT[b.status] && (
        <ConfirmButton className="btn btn-primary" message={`Move this event to "${label(NEXT[b.status])}"? This cannot be undone.`}
          onConfirm={() => move(NEXT[b.status], 'Event updated')}>Mark as {label(NEXT[b.status])}</ConfirmButton>
      )}
    </div>
  );
}

function AdminActions({ b, reload }) {
  const run = (action, message) => act(`/admin/bookings/${b._id}`, { method: 'PATCH', body: { action } }, message, reload);
  return (
    <div className="flex flex-wrap gap-2">
      {b.issue && !b.issue.resolved && <button className="btn btn-primary" onClick={() => run('resolve', 'Issue resolved')}>Resolve issue</button>}
      {b.paymentStatus !== 'paid' && !['cancelled', 'rejected'].includes(b.status) && (
        <ConfirmButton className="btn btn-accent" message="Cancel this booking as inappropriate or fraudulent?"
          onConfirm={() => run('cancel', 'Booking cancelled')}>Cancel booking</ConfirmButton>
      )}
    </div>
  );
}

export default function BookingDetail({ id, role }) {
  const Actions = { customer: CustomerActions, manager: ManagerActions, admin: AdminActions }[role];
  return (
    <Load path={`/${role}/bookings/${id}`} title="Booking details">
      {(b, reload) => (
        <div className="space-y-5">
          {STEPS.includes(b.status) && (
            <ul className="steps steps-vertical w-full sm:steps-horizontal">
              {STEPS.map((s, i) => <li key={s} className={`step ${i <= STEPS.indexOf(b.status) ? 'step-primary' : ''}`}>{label(s)}</li>)}
            </ul>
          )}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card-box space-y-1 p-5 text-sm">
              <h2 className="text-lg">{b.package.name}</h2>
              <p>Customer: {b.customerName} ({b.customerEmail}, {b.phone})</p>
              <p>Event: {b.eventType} on {day(b.eventDate)}</p>
              <p>Location: {b.location}</p>
              <p>Guests: {b.guests}</p>
              <p>Instructions: {b.notes || 'None'}</p>
            </div>
            <div className="card-box space-y-2 p-5 text-sm">
              <p>{taka(b.package.pricePerPerson)} × {b.guests} guests</p>
              <p className="font-display text-3xl text-primary">{taka(b.totalAmount)}</p>
              <p>Booking: <Badge value={b.status} /></p>
              <p>Payment: <Badge value={paymentLabel(b)} /></p>
              {b.payments.map((t) => <p key={t._id} className="break-all text-xs">{t.tranId} · {t.method} · {label(t.status)}</p>)}
              {b.issue && <p className="alert alert-warning">Reported: {b.issue.message} {b.issue.resolved && '(resolved)'}</p>}
            </div>
          </div>
          <Actions b={b} reload={reload} />
          <h2 className="text-xl">Included menu</h2>
          <MenuList menu={b.package.menu} />
        </div>
      )}
    </Load>
  );
}
