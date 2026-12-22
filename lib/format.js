export const taka = (n) => `৳${Number(n || 0).toLocaleString('en-BD')}`;
export const day = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { dateStyle: 'medium' }) : '-');
export const label = (s) => String(s || '').replace('_', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
export const paymentLabel = (b) => (b.status === 'completed' && b.paymentStatus !== 'paid'
  && b.paymentStatus !== 'refunded' ? 'Awaiting Payment' : label(b.paymentStatus));
