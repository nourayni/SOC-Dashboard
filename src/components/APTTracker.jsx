import { aptGroups } from '../data/socData';

const riskColors = { critical: '#ff1744', high: '#ff6d00', medium: '#ffc400', low: '#00e676' };

export default function APTTracker() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🕵️ APT Threat Groups</h3>
        <span className="panel-badge">{aptGroups.filter(a => a.active).length} Active</span>
      </div>
      <div className="apt-list">
        {aptGroups.map((apt, i) => (
          <div key={i} className="apt-card">
            <div className="apt-header">
              <div className="apt-name">
                <span className={`apt-status-dot ${apt.active ? 'active' : 'inactive'}`}></span>
                {apt.name}
              </div>
              <span className="severity-badge" style={{ background: riskColors[apt.risk] + '22', color: riskColors[apt.risk] }}>
                {apt.risk.toUpperCase()}
              </span>
            </div>
            <div className="apt-info">
              <span>🌍 {apt.origin}</span>
              <span>🎯 {apt.targets}</span>
            </div>
            <div className="apt-ttps">
              {apt.ttps.map((t, j) => (
                <span key={j} className="ttp-tag">{t}</span>
              ))}
            </div>
            <div className="apt-footer">
              <span className="apt-date">Last seen: {apt.lastSeen}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
