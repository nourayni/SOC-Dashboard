import { useState, useEffect } from 'react';

const logTypes = [
  { msg: '[SIEM] Correlated event: multiple failed logins from {ip}', severity: 'high', source: 'Splunk' },
  { msg: '[IDS] Signature match: ET TROJAN CobaltStrike Beacon Activity', severity: 'critical', source: 'Suricata' },
  { msg: '[FW] Blocked outbound connection to {ip} (blacklisted)', severity: 'medium', source: 'PaloAlto' },
  { msg: '[EDR] Suspicious PowerShell execution on {host}', severity: 'high', source: 'CrowdStrike' },
  { msg: '[SIEM] New IOC match: domain update-srv.cdn-microsoft[.]xyz', severity: 'critical', source: 'Splunk' },
  { msg: '[FW] Port scan detected from {ip} — 150 ports in 3s', severity: 'medium', source: 'PaloAlto' },
  { msg: '[EDR] Process injection detected: svchost.exe → lsass.exe', severity: 'critical', source: 'CrowdStrike' },
  { msg: '[SOAR] Automated playbook triggered: isolate endpoint {host}', severity: 'high', source: 'Phantom' },
  { msg: '[DNS] Query to known DGA domain: xk4m2n.malware[.]ru', severity: 'high', source: 'DNS Filter' },
  { msg: '[SIEM] Lateral movement detected: {host} → SRV-DC01', severity: 'critical', source: 'Splunk' },
  { msg: '[WAF] SQL injection attempt blocked on /api/login', severity: 'medium', source: 'ModSecurity' },
  { msg: '[EDR] Mimikatz detected on endpoint {host}', severity: 'critical', source: 'CrowdStrike' },
  { msg: '[MAIL] Phishing email quarantined — sender: hr@company-update[.]net', severity: 'medium', source: 'Exchange' },
  { msg: '[FW] GeoIP block: connection from {ip} (North Korea)', severity: 'low', source: 'PaloAlto' },
  { msg: '[SIEM] Anomalous data transfer: 2.4GB outbound to {ip}', severity: 'high', source: 'Splunk' },
  { msg: '[IDS] Alert: EXPLOIT-KIT Angler redirector observed', severity: 'critical', source: 'Suricata' },
  { msg: '[SOAR] Ticket created: INC-2026-0219-{num}', severity: 'low', source: 'Phantom' },
  { msg: '[EDR] Ransomware canary file modified on {host}', severity: 'critical', source: 'CrowdStrike' },
];

const randomIP = () => `${Math.floor(Math.random() * 223) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
const randomHost = () => `WS-${String(Math.floor(Math.random() * 500) + 1).padStart(3, '0')}`;
const randomNum = () => String(Math.floor(Math.random() * 9999)).padStart(4, '0');

const severityColors = { critical: '#ff1744', high: '#ff6d00', medium: '#ffc400', low: '#00e676' };

export default function LiveFeed() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Initial batch
    const initial = Array.from({ length: 8 }, () => generateLog());
    setLogs(initial);

    const interval = setInterval(() => {
      setLogs(prev => [generateLog(), ...prev.slice(0, 19)]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  function generateLog() {
    const template = logTypes[Math.floor(Math.random() * logTypes.length)];
    const msg = template.msg
      .replace('{ip}', randomIP())
      .replace('{host}', randomHost())
      .replace('{num}', randomNum());
    return {
      timestamp: new Date().toISOString(),
      msg,
      severity: template.severity,
      source: template.source,
      id: Math.random().toString(36).slice(2, 10),
    };
  }

  return (
    <div className="panel live-feed-panel">
      <div className="panel-header">
        <h3>📺 Live Event Feed</h3>
        <div className="live-indicator">
          <span className="live-dot"></span>
          LIVE
        </div>
      </div>
      <div className="live-feed">
        {logs.map((log) => (
          <div key={log.id} className="feed-line">
            <span className="feed-time">{log.timestamp.slice(11, 19)}</span>
            <span className="feed-severity" style={{ color: severityColors[log.severity] }}>
              [{log.severity.toUpperCase()}]
            </span>
            <span className="feed-source">[{log.source}]</span>
            <span className="feed-msg">{log.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
