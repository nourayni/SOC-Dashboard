import { geoThreats } from '../data/socData';

export default function GeoThreats() {
  return (
    <div className="panel">
      <div className="panel-header">
        <h3>🌍 Threat Origins</h3>
      </div>
      <div className="geo-list">
        {geoThreats.map((geo, i) => (
          <div key={i} className="geo-item">
            <div className="geo-left">
              <span className="geo-flag">{geo.flag}</span>
              <span className="geo-country">{geo.country}</span>
            </div>
            <div className="geo-bar-container">
              <div className="geo-bar" style={{
                width: `${geo.percentage}%`,
                background: `linear-gradient(90deg, #6366f1, ${geo.percentage > 20 ? '#ff1744' : geo.percentage > 10 ? '#ff6d00' : '#06b6d4'})`,
              }}></div>
            </div>
            <div className="geo-right">
              <span className="geo-attacks">{geo.attacks.toLocaleString()}</span>
              <span className="geo-percent">{geo.percentage}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
