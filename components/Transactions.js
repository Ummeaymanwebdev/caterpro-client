'use client';
import { useState } from 'react';
import { act } from '@/lib/act';
import { day, label, taka } from '@/lib/format';
import { Badge, ConfirmButton, DataTable } from './ui';

export default function Transactions({ rows, admin, managers = {}, reload }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <DataTable rows={rows} search={['customerName', 'tranId', 'packageName', 'status']} empty="No transactions" columns={[
        ['Customer', (t) => t.customerName],
        ...(admin ? [['Manager', (t) => managers[t.managerId] || '-']] : []),
        ['Amount', (t) => taka(t.amount)],
        ['Method', (t) => t.method],
        ['Status', (t) => <><Badge value={t.status} />{t.needsRefund && <span className="badge badge-sm badge-error">Refund needed</span>}</>],
        ['', (t) => (
          <div className="flex gap-1">
            <button className="btn btn-xs" onClick={() => setOpen(t)}>View</button>
            {admin && (t.status === 'paid' || t.needsRefund) && (
              <ConfirmButton className="btn btn-xs btn-accent" message="Record this as refunded? Issue the money back from the SSLCommerz panel first."
                onConfirm={() => act(`/admin/transactions/${t._id}/refund`, { method: 'PATCH' }, 'Marked refunded', reload)}>Refund</ConfirmButton>
            )}
          </div>
        )],
      ]} />
      {open && (
        <div className="modal modal-open" role="dialog">
          <div className="modal-box">
            <h3 className="text-xl">Transaction details</h3>
            <dl className="mt-3 space-y-1 break-all text-sm">
              {[['ID', open.tranId], ['Customer', open.customerName], ['Package', open.packageName], ['Amount', taka(open.amount)],
                ['Method', open.method], ['Bank reference', open.bankTranId || '-'], ['Status', label(open.status)],
                ['Created', day(open.createdAt)], ['Paid', day(open.paidAt)]].map(([k, v]) => <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{v}</dd></div>)}
            </dl>
            <div className="modal-action"><button className="btn" onClick={() => setOpen(null)}>Close</button></div>
          </div>
        </div>
      )}
    </>
  );
}
