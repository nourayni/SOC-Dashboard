import { cveData } from '../data/socData';

const severityColors = { critical: '#ff1744', high: '#ff6d00', medium: '#ffc400', low: '#00e676' };

export default function CVEPanel() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🐛 CVE Monitoring</h3>
        <span className="panel-badge">{cveData.filter(c => c.exploited).length} Exploited ITW</span>
      </div>
      <div className="cve-list">
        {cveData.map((cve, i) => (
          <div key={i} className="cve-card">
            <div className="cve-header">
              <span className="cve-id">{cve.id}</span>
              <div className="cve-badges">
                <span className="cvss-badge" style={{ background: severityColors[cve.severity] + '22', color: severityColors[cve.severity] }}>
                  CVSS {cve.cvss}
                </span>
                {cve.exploited && <span className="exploited-badge">⚡ Exploited</span>}
                {cve.patch ? <span className="patch-badge patch-yes">✅ Patched</span> : <span className="patch-badge patch-no">❌ No Patch</span>}
              </div>
            </div>
            <div className="cve-product">{cve.product}</div>
            <div className="cve-desc">{cve.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
