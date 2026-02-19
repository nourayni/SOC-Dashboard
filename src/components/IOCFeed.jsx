import { useState, useEffect } from 'react';
import { iocData } from '../data/socData';

const typeColors = {
  IP: '#6366f1',
  Domain: '#06b6d4',
  Hash: '#d500f9',
  URL: '#ff9100',
};

export default function IOCFeed() {
  const [iocs, setIocs] = useState(iocData);

  useEffect(() => {
    const interval = setInterval(() => {
      setIocs(prev => {
        const updated = [...prev];
        const idx = Math.floor(Math.random() * updated.length);
        updated[idx] = {
          ...updated[idx],
          confidence: Math.min(100, Math.max(50, updated[idx].confidence + Math.floor(Math.random() * 5) - 2)),
          lastSeen: new Date().toISOString().slice(0, 10),
        };
        return updated;
      });
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🎯 IOC Feed — Indicators of Compromise</h3>
        <span className="panel-badge">{iocs.length} Active IOCs</span>
      </div>
      <div className="table-container">
        <table className="soc-table ioc-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
              <th>Threat</th>
              <th>Confidence</th>
              <th>Source</th>
              <th>Last Seen</th>
            </tr>
          </thead>
          <tbody>
            {iocs.map((ioc, i) => (
              <tr key={i}>
                <td>
                  <span className="ioc-type" style={{ background: typeColors[ioc.type] + '22', color: typeColors[ioc.type] }}>
                    {ioc.type}
                  </span>
                </td>
                <td className="mono ioc-value">{ioc.value}</td>
                <td>{ioc.threat}</td>
                <td>
                  <div className="confidence-bar">
                    <div className="confidence-fill" style={{
                      width: `${ioc.confidence}%`,
                      background: ioc.confidence > 90 ? '#ff1744' : ioc.confidence > 70 ? '#ff6d00' : '#ffc400'
                    }}></div>
                    <span className="confidence-text">{ioc.confidence}%</span>
                  </div>
                </td>
                <td className="ioc-source">{ioc.source}</td>
                <td className="mono">{ioc.lastSeen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
