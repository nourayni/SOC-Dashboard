import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { alertsBySeverity } from '../data/socData';

export default function ThreatChart() {
  const [data, setData] = useState(alertsBySeverity);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => prev.map(item => ({
        ...item,
        value: item.value + Math.floor(Math.random() * 5) - 1,
      })));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="panel" style={{ height: '100%' }}>
      <div className="panel-header">
        <h3>📊 Alerts by Severity</h3>
        <span className="panel-badge">{total} total</span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value" stroke="none">
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: '#1a1d29', border: '1px solid #2a2d3a', borderRadius: '8px', color: '#e2e8f0' }} />
          <Legend verticalAlign="bottom" formatter={(value) => <span style={{ color: '#94a3b8', fontSize: '12px' }}>{value}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
