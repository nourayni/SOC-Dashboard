import { mitreAttackData } from '../data/socData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const trendIcon = (trend) => {
  if (trend === 'up') return <TrendingUp size={12} style={{ color: '#ff1744' }} />;
  if (trend === 'down') return <TrendingDown size={12} style={{ color: '#00e676' }} />;
  return <Minus size={12} style={{ color: '#64748b' }} />;
};

const heatColor = (count) => {
  if (count > 50) return '#ff174466';
  if (count > 30) return '#ff6d0044';
  if (count > 15) return '#ffc40033';
  return '#6366f122';
};

export default function MitreAttack() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🛡️ MITRE ATT&CK — Technique Heatmap</h3>
        <div className="mitre-legend">
          <span className="mitre-heat" style={{ background: '#ff174466' }}>High</span>
          <span className="mitre-heat" style={{ background: '#ff6d0044' }}>Medium</span>
          <span className="mitre-heat" style={{ background: '#ffc40033' }}>Low</span>
        </div>
      </div>
      <div className="mitre-grid">
        {mitreAttackData.tactics.map((tactic) => (
          <div key={tactic.id} className="mitre-tactic">
            <div className="tactic-header">
              <span className="tactic-id">{tactic.id}</span>
              <span className="tactic-name">{tactic.name}</span>
            </div>
            <div className="techniques-list">
              {tactic.techniques.map((tech) => (
                <div key={tech.id} className="technique-item" style={{ background: heatColor(tech.count) }}>
                  <div className="tech-top">
                    <span className="tech-id">{tech.id}</span>
                    {trendIcon(tech.trend)}
                  </div>
                  <div className="tech-name">{tech.name}</div>
                  <div className="tech-count">{tech.count} hits</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
