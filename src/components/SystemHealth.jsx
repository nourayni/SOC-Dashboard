import { useState, useEffect } from 'react';
import { systemHealth } from '../data/socData';

const statusColors = {
  operational: '#00e676',
  degraded: '#ffc400',
  maintenance: '#64748b',
  down: '#ff1744',
};

export default function SystemHealth() {
  const [systems, setSystems] = useState(systemHealth);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystems(prev => prev.map(sys => {
        if (sys.status === 'maintenance') return sys;
        return {
          ...sys,
          cpu: Math.min(100, Math.max(5, sys.cpu + Math.floor(Math.random() * 10) - 5)),
          memory: Math.min(100, Math.max(10, sys.memory + Math.floor(Math.random() * 8) - 4)),
          eps: Math.max(0, sys.eps + Math.floor(Math.random() * 500) - 250),
        };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🖥️ System Health</h3>
      </div>
      <div className="health-list">
        {systems.map((sys, i) => (
          <div key={i} className="health-item">
            <div className="health-header">
              <span className="health-dot" style={{ background: statusColors[sys.status] }}></span>
              <span className="health-name">{sys.name}</span>
              <span className="health-status" style={{ color: statusColors[sys.status] }}>
                {sys.status.charAt(0).toUpperCase() + sys.status.slice(1)}
              </span>
            </div>
            {sys.status !== 'maintenance' && (
              <div className="health-metrics">
                <div className="metric">
                  <span className="metric-label">CPU</span>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{
                      width: `${sys.cpu}%`,
                      background: sys.cpu > 80 ? '#ff1744' : sys.cpu > 60 ? '#ffc400' : '#00e676',
                    }}></div>
                  </div>
                  <span className="metric-value">{sys.cpu}%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">MEM</span>
                  <div className="metric-bar">
                    <div className="metric-fill" style={{
                      width: `${sys.memory}%`,
                      background: sys.memory > 85 ? '#ff1744' : sys.memory > 70 ? '#ffc400' : '#00e676',
                    }}></div>
                  </div>
                  <span className="metric-value">{sys.memory}%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">EPS</span>
                  <span className="metric-eps">{sys.eps.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
