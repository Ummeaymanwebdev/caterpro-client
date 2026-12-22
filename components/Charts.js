'use client';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { label } from '@/lib/format';

const COLORS = ['#354024', '#889063', '#432b1d', '#1d6fa5', '#7a8b4f', '#8a5a83', '#666'];

const Box = ({ title, empty, children }) => (
  <div className="card-box p-4">
    <h2 className="mb-3 text-lg">{title}</h2>
    {empty ? <p className="grid h-64 place-items-center text-sm opacity-60">No data yet</p>
      : <div className="h-64"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div>}
  </div>
);

const Bars = ({ title, data, x, y, color }) => (
  <Box title={title} empty={!data.length}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} />
      <XAxis dataKey={x} tick={{ fontSize: 11 }} />
      <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
      <Tooltip />
      <Bar dataKey={y} fill={color} radius={[6, 6, 0, 0]} />
    </BarChart>
  </Box>
);

export default function Charts({ stats }) {
  const status = stats.statusDistribution.map((s) => ({ name: label(s.status), value: s.count }));
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Bars title="Monthly revenue (৳)" data={stats.monthlyRevenue} x="month" y="revenue" color="#354024" />
      <Box title="Booking status" empty={!status.length}>
        <PieChart>
          <Pie data={status} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90}>
            {status.map((s, i) => <Cell key={s.name} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip /><Legend />
        </PieChart>
      </Box>
      <Bars title="Most popular packages" data={stats.popularPackages} x="name" y="count" color="#889063" />
      {stats.perManager && <Bars title="Bookings per manager" data={stats.perManager} x="name" y="count" color="#432b1d" />}
    </div>
  );
}
