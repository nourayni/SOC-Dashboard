import { useState, useEffect } from 'react';
import { ShieldAlert, Bug, Skull, FileWarning, Server, Eye, Crosshair, TrendingUp } from 'lucide-react';

export default function StatsOverview() {
  const [stats, setStats] = useState({
    totalAlerts: 519,
    criticalAlerts: 42,
    activeIncidents: 7,
    iocDetected: 156,
    endpointsMonitored: 1247,
    threatsBlocked: 3892,
    meanTimeDetect: 4.2,
    meanTimeRespond: 18.7,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        totalAlerts: prev.totalAlerts + Math.floor(Math.random() * 3),
        criticalAlerts: prev.criticalAlerts + (Math.random() > 0.7 ? 1 : 0),
        iocDetected: prev.iocDetected + (Math.random() > 0.6 ? 1 : 0),
        threatsBlocked: prev.threatsBlocked + Math.floor(Math.random() * 5),
        meanTimeDetect: +(prev.meanTimeDetect + (Math.random() - 0.5) * 0.3).toFixed(1),
        meanTimeRespond: +(prev.meanTimeRespond + (Math.random() - 0.5) * 0.5).toFixed(1),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cards = [
    { label: 'Total Alerts (24h)', value: stats.totalAlerts, icon: ShieldAlert, color: '#ff6d00', trend: '+12%' },
    { label: 'Critical Alerts', value: stats.criticalAlerts, icon: Skull, color: '#ff1744', trend: '+8%' },
    { label: 'Active Incidents', value: stats.activeIncidents, icon: Bug, color: '#d500f9', trend: '-2' },
    { label: 'IOCs Detected', value: stats.iocDetected, icon: Crosshair, color: '#00b0ff', trend: '+23' },
    { label: 'Endpoints Monitored', value: stats.endpointsMonitored.toLocaleString(), icon: Server, color: '#00e676', trend: 'Stable' },
    { label: 'Threats Blocked', value: stats.threatsBlocked.toLocaleString(), icon: Eye, color: '#ffc400', trend: '+156' },
    { label: 'MTTD (min)', value: stats.meanTimeDetect, icon: TrendingUp, color: '#18ffff', trend: '-0.3' },
    { label: 'MTTR (min)', value: stats.meanTimeRespond, icon: FileWarning, color: '#ff9100', trend: '-1.2' },
  ];

  return (
    <div className="stats-overview">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div key={i} className="stat-card">
            <div className="stat-card-header">
              <Icon size={20} style={{ color: card.color }} />
              <span className="stat-trend" style={{ color: card.trend.startsWith('+') ? '#ff6d00' : card.trend.startsWith('-') ? '#00e676' : '#64748b' }}>
                {card.trend}
              </span>
            </div>
            <div className="stat-value" style={{ color: card.color }}>{card.value}</div>
            <div className="stat-label">{card.label}</div>
          </div>
        );
      })}
    </div>
  );
}
