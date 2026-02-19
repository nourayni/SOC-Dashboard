import { useState, useEffect } from 'react';
import { topAttackedPorts } from '../data/socData';

export default function TopPorts() {
  const [ports, setPorts] = useState(topAttackedPorts);

  useEffect(() => {
    const interval = setInterval(() => {
      setPorts(prev => prev.map(p => ({
        ...p,
        attacks: p.attacks + Math.floor(Math.random() * 50),
      })));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const maxAttacks = Math.max(...ports.map(p => p.attacks));

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🔌 Top Attacked Ports</h3>
      </div>
      <div className="ports-list">
        {ports.map((port, i) => (
          <div key={i} className="port-item">
            <div className="port-info">
              <span className="port-number">:{port.port}</span>
              <span className="port-service">{port.service}</span>
            </div>
            <div className="port-bar-container">
              <div className="port-bar" style={{
                width: `${(port.attacks / maxAttacks) * 100}%`,
                background: i < 2 ? 'linear-gradient(90deg, #ff1744, #ff6d00)' : i < 4 ? 'linear-gradient(90deg, #ff6d00, #ffc400)' : 'linear-gradient(90deg, #6366f1, #06b6d4)',
              }}></div>
            </div>
            <div className="port-stats">
              <span className="port-count">{port.attacks.toLocaleString()}</span>
              <span className={`port-trend ${port.trend.startsWith('+') ? 'trend-up' : 'trend-down'}`}>{port.trend}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
