'use client';
import { useState } from 'react';
import BookingTable from '@/components/BookingTable';
import Load from '@/components/Load';

const TABS = {
  Upcoming: ['confirmed', 'preparation'],
  Ongoing: ['in_progress'],
  Completed: ['completed'],
};

export default function Page() {
  const [tab, setTab] = useState('Upcoming');
  return (
    <Load path="/manager/bookings" title="Confirmed events">
      {(rows) => (
        <>
          <div role="tablist" className="tabs tabs-box w-fit">
            {Object.keys(TABS).map((t) => <button key={t} role="tab" className={`tab ${t === tab ? 'tab-active' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          <BookingTable showCustomer base="/dashboard/manager/bookings"
            rows={rows.filter((b) => TABS[tab].includes(b.status)).sort((a, b) => a.eventDate.localeCompare(b.eventDate))} />
        </>
      )}
    </Load>
  );
}
