import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import useEmployees from '../../hooks/useEmployees';

const COLORS = [
  '#4f46e5','#059669','#d97706','#dc2626',
  '#0284c7','#7c3aed','#db2777','#16a34a','#ea580c',
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#fff', border: '1px solid #e5e7eb',
      borderRadius: 8, padding: '8px 12px',
      fontSize: '.8rem', boxShadow: '0 4px 12px rgba(0,0,0,.1)',
    }}>
      <div style={{ fontWeight: 700, color: '#111827' }}>{label}</div>
      <div style={{ color: '#4f46e5', marginTop: 2 }}>{payload[0].value} employees</div>
    </div>
  );
};

const DeptChart = () => {
  const { stats } = useEmployees();
  const data = [...stats.deptData].sort((a, b) => b.count - a.count);

  return (
    <div className="ems-card h-100">
      <div className="ems-card-hdr">
        <h6>
          <i className="bi bi-bar-chart-fill me-2 text-primary" />
          Employees by Department
        </h6>
      </div>
      <div style={{ padding: '1rem' }}>
        {data.length === 0 ? (
          <div className="text-center text-muted py-4" style={{ fontSize: '.85rem' }}>
            No data yet
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: '#6b7280' }}
                tickLine={false} axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#6b7280' }}
                tickLine={false} axisLine={false}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f3f4f6' }} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={48}>
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default DeptChart;
