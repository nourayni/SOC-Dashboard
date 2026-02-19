import { useState, useEffect } from 'react';
import { alertsData } from '../data/socData';

const severityColors = {
  critical: '#ff1744',
  high: '#ff6d00',
  medium: '#ffc400',
  low: '#00e676',
};

const statusBadge = {
  open: { bg: '#ff174422', color: '#ff1744', label: 'Open' },
  investigating: { bg: '#ff6d0022', color: '#ff6d00', label: 'Investigating' },
  escalated: { bg: '#d500f922', color: '#d500f9', label: 'Escalated' },
  closed: { bg: '#00e67622', color: '#00e676', label: 'Closed' },
};

export default function AlertsTable() {
  const [alerts, setAlerts] = useState(alertsData);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const interval = setInterval(() => {
      setAlerts(prev => {
        const updated = [...prev];
        const idx = Math.floor(Math.random() * updated.length);
        const statuses = ['open', 'investigating', 'escalated', 'closed'];
        updated[idx] = { ...updated[idx], status: statuses[Math.floor(Math.random() * statuses.length)] };
        return updated;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🚨 Security Alerts</h3>
        <div className="filter-buttons">
          {['all', 'critical', 'high', 'medium', 'low'].map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}
              style={filter === f ? { background: severityColors[f] || '#6366f1', color: '#fff' } : {}}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="table-container">
        <table className="soc-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Severity</th>
              <th>Type</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Analyst</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((alert, i) => {
              const badge = statusBadge[alert.status];
              return (
                <tr key={i} className={`alert-row severity-${alert.severity}`}>
                  <td className="alert-id">{alert.id}</td>
                  <td>
                    <span className="severity-badge" style={{ background: severityColors[alert.severity] + '22', color: severityColors[alert.severity], borderLeft: `3px solid ${severityColors[alert.severity]}` }}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </td>
                  <td>{alert.type}</td>
                  <td className="mono">{alert.source}</td>
                  <td className="mono">{alert.destination}</td>
                  <td>
                    <span className="status-badge" style={{ background: badge.bg, color: badge.color }}>
                      {badge.label}
                    </span>
                  </td>
                  <td>{alert.analyst}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
