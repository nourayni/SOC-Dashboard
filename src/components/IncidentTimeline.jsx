import { useState, useEffect } from 'react';
import { incidentTimeline } from '../data/socData';
import { AlertTriangle, Shield, Skull, Search, Lock, Info, Mail, Key } from 'lucide-react';

const iconMap = {
  alert: AlertTriangle,
  shield: Shield,
  skull: Skull,
  search: Search,
  lock: Lock,
  info: Info,
  mail: Mail,
  key: Key,
};

const severityColors = { critical: '#ff1744', high: '#ff6d00', medium: '#ffc400', low: '#00e676' };

export default function IncidentTimeline() {
  const [events, setEvents] = useState(incidentTimeline);

  useEffect(() => {
    const interval = setInterval(() => {
      const newEvent = {
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
        event: [
          'New suspicious connection detected',
          'Failed login attempt from unknown IP',
          'Firewall rule triggered — outbound',
          'Anomalous DNS query detected',
          'Endpoint scan completed with findings',
          'Phishing email quarantined',
          'Malware signature updated',
        ][Math.floor(Math.random() * 7)],
        severity: ['critical', 'high', 'medium', 'low'][Math.floor(Math.random() * 4)],
        icon: ['alert', 'shield', 'search', 'lock'][Math.floor(Math.random() * 4)],
      };
      setEvents(prev => [newEvent, ...prev.slice(0, 9)]);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel" style={{ height: '100%' }}>
      <div className="panel-header">
        <h3>🕐 Incident Timeline</h3>
      </div>
      <div className="timeline">
        {events.map((event, i) => {
          const Icon = iconMap[event.icon] || AlertTriangle;
          return (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" style={{ background: severityColors[event.severity] }}>
                <Icon size={12} />
              </div>
              <div className="timeline-content">
                <div className="timeline-time">{event.time}</div>
                <div className="timeline-event">{event.event}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
