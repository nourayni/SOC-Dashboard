import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { networkTrafficData } from '../data/socData';

export default function NetworkTraffic() {
  const [data, setData] = useState(networkTrafficData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => prev.map(item => ({
        ...item,
        inbound: item.inbound + Math.floor(Math.random() * 200) - 100,
        outbound: item.outbound + Math.floor(Math.random() * 150) - 75,
        malicious: Math.max(0, item.malicious + Math.floor(Math.random() * 6) - 3),
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>📡 Network Traffic (24h)</h3>
        <div className="traffic-legend">
          <span><span className="dot" style={{ background: '#6366f1' }}></span>Inbound</span>
          <span><span className="dot" style={{ background: '#06b6d4' }}></span>Outbound</span>
          <span><span className="dot" style={{ background: '#ff1744' }}></span>Malicious</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="inGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="outGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="malGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff1744" stopOpacity={0.5}/>
              <stop offset="95%" stopColor="#ff1744" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="time" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
          <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: '#1a1d29', border: '1px solid #2a2d3a', borderRadius: '8px', color: '#e2e8f0' }} />
          <Area type="monotone" dataKey="inbound" stroke="#6366f1" fill="url(#inGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="outbound" stroke="#06b6d4" fill="url(#outGrad)" strokeWidth={2} />
          <Area type="monotone" dataKey="malicious" stroke="#ff1744" fill="url(#malGrad)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
