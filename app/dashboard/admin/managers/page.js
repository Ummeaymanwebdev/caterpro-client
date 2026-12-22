'use client';
import { useState } from 'react';
import Load from '@/components/Load';
import Users from '@/components/Users';
import { act } from '@/lib/act';

export default function Page() {
  const [version, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);
  return (
    <>
      <h1 className="text-2xl">Catering managers</h1>
      <form className="card-box flex flex-wrap gap-2 p-4" onSubmit={async (e) => {
        e.preventDefault();
        const form = e.target;
        if (await act('/admin/managers', { method: 'POST', body: { email: form.email.value } }, 'Manager authorized', refresh)) form.reset();
      }}>
        <input name="email" type="email" required className="input flex-1" placeholder="Email of a registered customer" />
        <button className="btn btn-primary">Authorize manager</button>
      </form>
      <Load key={`r${version}`} path="/admin/partner-requests">
        {(rows, reload) => rows.map((r) => (
          <div key={r._id} className="card-box flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <div><strong>{r.businessName}</strong> · {r.name} ({r.email}) · {r.contact}<p className="opacity-70">{r.message}</p></div>
            <div className="flex gap-2">
              {['approved', 'rejected'].map((status) => (
                <button key={status} className={`btn btn-sm ${status === 'approved' ? 'btn-primary' : ''}`}
                  onClick={() => act(`/admin/partner-requests/${r._id}`, { method: 'PATCH', body: { status } }, `Application ${status}`, () => { reload(); refresh(); })}>
                  {status === 'approved' ? 'Approve' : 'Reject'}
                </button>
              ))}
            </div>
          </div>
        ))}
      </Load>
      <div key={version} className="space-y-4"><Users role="manager" /></div>
    </>
  );
}
