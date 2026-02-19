import { useState, useEffect } from 'react';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import AlertsTable from './components/AlertsTable';
import ThreatChart from './components/ThreatChart';
import MitreAttack from './components/MitreAttack';
import APTTracker from './components/APTTracker';
import CVEPanel from './components/CVEPanel';
import IOCFeed from './components/IOCFeed';
import IncidentTimeline from './components/IncidentTimeline';
import NetworkTraffic from './components/NetworkTraffic';
import GeoThreats from './components/GeoThreats';
import PentestFindings from './components/PentestFindings';
import SystemHealth from './components/SystemHealth';
import TopPorts from './components/TopPorts';
import LiveFeed from './components/LiveFeed';
import './App.css';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="soc-dashboard">
      <Header currentTime={currentTime} />
      <div className="dashboard-content">
        <StatsOverview />
        <div className="dashboard-grid">
          <div className="grid-col-8">
            <NetworkTraffic />
          </div>
          <div className="grid-col-4">
            <ThreatChart />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-8">
            <AlertsTable />
          </div>
          <div className="grid-col-4">
            <IncidentTimeline />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-12">
            <MitreAttack />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-6">
            <APTTracker />
          </div>
          <div className="grid-col-6">
            <CVEPanel />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-6">
            <IOCFeed />
          </div>
          <div className="grid-col-6">
            <PentestFindings />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-4">
            <GeoThreats />
          </div>
          <div className="grid-col-4">
            <TopPorts />
          </div>
          <div className="grid-col-4">
            <SystemHealth />
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="grid-col-12">
            <LiveFeed />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
