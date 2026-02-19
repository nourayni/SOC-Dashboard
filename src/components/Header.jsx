import { Shield, Wifi, WifiOff, Activity } from 'lucide-react';

export default function Header({ currentTime }) {
  const formatTime = (date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <header className="soc-header">
      <div className="header-left">
        <Shield size={28} className="header-icon pulse-icon" />
        <div>
          <h1>SOC Dashboard</h1>
          <span className="header-subtitle">Security Operations Center — Threat Monitoring</span>
        </div>
      </div>
      <div className="header-center">
        <div className="header-status">
          <span className="status-dot status-green"></span>
          <span>SIEM Online</span>
        </div>
        <div className="header-status">
          <span className="status-dot status-green"></span>
          <span>IDS/IPS Active</span>
        </div>
        <div className="header-status">
          <span className="status-dot status-yellow"></span>
          <span>EDR Degraded</span>
        </div>
        <div className="header-status">
          <Activity size={14} className="header-activity" />
          <span>DEFCON 3</span>
        </div>
      </div>
      <div className="header-right">
        <div className="header-time">{formatTime(currentTime)}</div>
        <div className="header-date">{formatDate(currentTime)}</div>
        <div className="header-utc">UTC {currentTime.toISOString().slice(11, 19)}</div>
      </div>
    </header>
  );
}
