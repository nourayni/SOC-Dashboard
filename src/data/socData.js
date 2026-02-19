// ===================== STATIC SOC DATA =====================

export const alertsData = [
  { id: 'ALR-0001', severity: 'critical', source: '10.0.1.45', destination: '185.220.101.34', type: 'C2 Beacon Detected', timestamp: '2026-02-19T08:12:33Z', status: 'open', analyst: 'Unassigned' },
  { id: 'ALR-0002', severity: 'high', source: '10.0.2.78', destination: '91.215.85.12', type: 'Data Exfiltration Attempt', timestamp: '2026-02-19T08:10:15Z', status: 'investigating', analyst: 'A. Martin' },
  { id: 'ALR-0003', severity: 'critical', source: '10.0.3.102', destination: '45.33.32.156', type: 'Ransomware Behavior', timestamp: '2026-02-19T08:09:44Z', status: 'open', analyst: 'Unassigned' },
  { id: 'ALR-0004', severity: 'medium', source: '10.0.1.200', destination: '8.8.8.8', type: 'DNS Tunneling Suspected', timestamp: '2026-02-19T08:05:22Z', status: 'investigating', analyst: 'L. Chen' },
  { id: 'ALR-0005', severity: 'high', source: '10.0.4.55', destination: '103.224.182.250', type: 'Brute Force SSH', timestamp: '2026-02-19T08:02:10Z', status: 'open', analyst: 'Unassigned' },
  { id: 'ALR-0006', severity: 'low', source: '10.0.2.33', destination: '172.217.14.206', type: 'Policy Violation - TOR', timestamp: '2026-02-19T07:58:03Z', status: 'closed', analyst: 'S. Kumar' },
  { id: 'ALR-0007', severity: 'critical', source: '10.0.5.10', destination: '198.51.100.1', type: 'Lateral Movement Detected', timestamp: '2026-02-19T07:55:41Z', status: 'escalated', analyst: 'J. Dupont' },
  { id: 'ALR-0008', severity: 'high', source: '10.0.1.77', destination: '209.141.33.182', type: 'Malware Download', timestamp: '2026-02-19T07:50:29Z', status: 'investigating', analyst: 'A. Martin' },
  { id: 'ALR-0009', severity: 'medium', source: '10.0.3.45', destination: '192.168.1.1', type: 'Privilege Escalation', timestamp: '2026-02-19T07:45:18Z', status: 'open', analyst: 'Unassigned' },
  { id: 'ALR-0010', severity: 'low', source: '10.0.6.12', destination: '142.250.185.78', type: 'Suspicious User Agent', timestamp: '2026-02-19T07:40:55Z', status: 'closed', analyst: 'L. Chen' },
  { id: 'ALR-0011', severity: 'critical', source: '10.0.2.99', destination: '23.129.64.100', type: 'Zero-Day Exploit Attempt', timestamp: '2026-02-19T07:35:12Z', status: 'escalated', analyst: 'J. Dupont' },
  { id: 'ALR-0012', severity: 'high', source: '10.0.4.120', destination: '185.100.87.174', type: 'Credential Harvesting', timestamp: '2026-02-19T07:30:44Z', status: 'open', analyst: 'Unassigned' },
];

export const aptGroups = [
  { name: 'APT28 (Fancy Bear)', origin: 'Russia', targets: 'Government, Military, Media', lastSeen: '2026-02-18', ttps: ['T1566', 'T1059', 'T1071'], risk: 'critical', active: true },
  { name: 'APT29 (Cozy Bear)', origin: 'Russia', targets: 'Government, Think Tanks', lastSeen: '2026-02-17', ttps: ['T1195', 'T1027', 'T1053'], risk: 'critical', active: true },
  { name: 'APT41 (Double Dragon)', origin: 'China', targets: 'Healthcare, Telecom, Tech', lastSeen: '2026-02-19', ttps: ['T1190', 'T1055', 'T1003'], risk: 'high', active: true },
  { name: 'Lazarus Group', origin: 'North Korea', targets: 'Finance, Crypto, Defense', lastSeen: '2026-02-16', ttps: ['T1566.001', 'T1059.001', 'T1486'], risk: 'critical', active: true },
  { name: 'APT33 (Elfin)', origin: 'Iran', targets: 'Aviation, Energy, Petrochemical', lastSeen: '2026-02-10', ttps: ['T1110', 'T1078', 'T1573'], risk: 'high', active: false },
  { name: 'Turla', origin: 'Russia', targets: 'Government, Diplomatic', lastSeen: '2026-02-15', ttps: ['T1071.001', 'T1059.001', 'T1547'], risk: 'high', active: true },
  { name: 'Kimsuky', origin: 'North Korea', targets: 'Research, Government, Media', lastSeen: '2026-02-12', ttps: ['T1566.001', 'T1056', 'T1560'], risk: 'medium', active: false },
  { name: 'MuddyWater', origin: 'Iran', targets: 'Telecom, Government, Oil & Gas', lastSeen: '2026-02-14', ttps: ['T1059.001', 'T1547.001', 'T1071.001'], risk: 'high', active: true },
];

export const cveData = [
  { id: 'CVE-2026-0217', severity: 'critical', cvss: 9.8, product: 'Apache Log4j', description: 'Remote code execution via JNDI injection in logging framework', exploited: true, patch: true },
  { id: 'CVE-2026-1042', severity: 'critical', cvss: 9.9, product: 'Microsoft Exchange', description: 'Authentication bypass leading to full server compromise', exploited: true, patch: false },
  { id: 'CVE-2026-0893', severity: 'high', cvss: 8.6, product: 'OpenSSL 3.x', description: 'Buffer overflow in TLS handshake processing', exploited: false, patch: true },
  { id: 'CVE-2026-0341', severity: 'high', cvss: 8.1, product: 'Cisco ASA', description: 'VPN credential disclosure through crafted packets', exploited: true, patch: true },
  { id: 'CVE-2026-0555', severity: 'critical', cvss: 10.0, product: 'Fortinet FortiOS', description: 'Pre-auth RCE vulnerability in SSL VPN portal', exploited: true, patch: false },
  { id: 'CVE-2026-0712', severity: 'medium', cvss: 6.5, product: 'WordPress Core', description: 'SQL injection via REST API endpoints', exploited: false, patch: true },
  { id: 'CVE-2026-0988', severity: 'high', cvss: 7.8, product: 'Linux Kernel 6.x', description: 'Local privilege escalation via netfilter subsystem', exploited: true, patch: true },
  { id: 'CVE-2026-1100', severity: 'critical', cvss: 9.1, product: 'VMware vCenter', description: 'SSRF leading to credential theft and lateral movement', exploited: false, patch: false },
];

export const iocData = [
  { type: 'IP', value: '185.220.101.34', threat: 'C2 Server - APT28', confidence: 95, firstSeen: '2026-01-15', lastSeen: '2026-02-19', source: 'Internal SIEM' },
  { type: 'IP', value: '91.215.85.12', threat: 'Data Exfil Endpoint', confidence: 88, firstSeen: '2026-02-01', lastSeen: '2026-02-19', source: 'Threat Intel Feed' },
  { type: 'Domain', value: 'update-srv.cdn-microsoft[.]xyz', threat: 'Phishing Infrastructure', confidence: 97, firstSeen: '2026-02-10', lastSeen: '2026-02-18', source: 'VirusTotal' },
  { type: 'Hash', value: 'a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4', threat: 'Cobalt Strike Beacon', confidence: 99, firstSeen: '2026-02-05', lastSeen: '2026-02-19', source: 'Sandbox Analysis' },
  { type: 'Domain', value: 'login-secure.0ffice365[.]net', threat: 'Credential Harvester', confidence: 92, firstSeen: '2026-02-12', lastSeen: '2026-02-17', source: 'PhishTank' },
  { type: 'IP', value: '103.224.182.250', threat: 'Brute Force Source', confidence: 85, firstSeen: '2026-01-28', lastSeen: '2026-02-19', source: 'Honeypot' },
  { type: 'Hash', value: 'f7e8d9c0b1a2f7e8d9c0b1a2f7e8d9c0', threat: 'Emotet Dropper', confidence: 96, firstSeen: '2026-02-08', lastSeen: '2026-02-16', source: 'MalwareBazaar' },
  { type: 'URL', value: 'hxxps://dl.dropbox[.]com/s/malware.exe', threat: 'Malware Delivery', confidence: 91, firstSeen: '2026-02-14', lastSeen: '2026-02-19', source: 'URLhaus' },
  { type: 'IP', value: '23.129.64.100', threat: 'TOR Exit Node', confidence: 100, firstSeen: '2026-01-01', lastSeen: '2026-02-19', source: 'TOR Project' },
  { type: 'Domain', value: 'api.telegram-update[.]ru', threat: 'C2 Channel - Turla', confidence: 93, firstSeen: '2026-02-03', lastSeen: '2026-02-18', source: 'OSINT' },
];

export const mitreAttackData = {
  tactics: [
    {
      id: 'TA0001', name: 'Initial Access', techniques: [
        { id: 'T1566', name: 'Phishing', count: 47, trend: 'up' },
        { id: 'T1190', name: 'Exploit Public-Facing App', count: 32, trend: 'up' },
        { id: 'T1195', name: 'Supply Chain Compromise', count: 8, trend: 'stable' },
        { id: 'T1078', name: 'Valid Accounts', count: 23, trend: 'up' },
      ]
    },
    {
      id: 'TA0002', name: 'Execution', techniques: [
        { id: 'T1059', name: 'Command & Scripting', count: 65, trend: 'up' },
        { id: 'T1203', name: 'Exploitation for Client Exec', count: 18, trend: 'down' },
        { id: 'T1204', name: 'User Execution', count: 34, trend: 'stable' },
      ]
    },
    {
      id: 'TA0003', name: 'Persistence', techniques: [
        { id: 'T1547', name: 'Boot/Logon Autostart', count: 29, trend: 'up' },
        { id: 'T1053', name: 'Scheduled Task/Job', count: 41, trend: 'stable' },
        { id: 'T1136', name: 'Create Account', count: 12, trend: 'down' },
      ]
    },
    {
      id: 'TA0004', name: 'Privilege Escalation', techniques: [
        { id: 'T1055', name: 'Process Injection', count: 22, trend: 'up' },
        { id: 'T1068', name: 'Exploitation for Priv Esc', count: 15, trend: 'up' },
        { id: 'T1548', name: 'Abuse Elevation Mechanism', count: 9, trend: 'stable' },
      ]
    },
    {
      id: 'TA0005', name: 'Defense Evasion', techniques: [
        { id: 'T1027', name: 'Obfuscated Files', count: 52, trend: 'up' },
        { id: 'T1070', name: 'Indicator Removal', count: 37, trend: 'stable' },
        { id: 'T1562', name: 'Impair Defenses', count: 19, trend: 'down' },
      ]
    },
    {
      id: 'TA0006', name: 'Credential Access', techniques: [
        { id: 'T1003', name: 'OS Credential Dumping', count: 28, trend: 'up' },
        { id: 'T1110', name: 'Brute Force', count: 56, trend: 'up' },
        { id: 'T1056', name: 'Input Capture', count: 14, trend: 'stable' },
      ]
    },
    {
      id: 'TA0007', name: 'Discovery', techniques: [
        { id: 'T1046', name: 'Network Service Scan', count: 43, trend: 'up' },
        { id: 'T1082', name: 'System Info Discovery', count: 31, trend: 'stable' },
        { id: 'T1087', name: 'Account Discovery', count: 25, trend: 'up' },
      ]
    },
    {
      id: 'TA0008', name: 'Lateral Movement', techniques: [
        { id: 'T1021', name: 'Remote Services', count: 36, trend: 'up' },
        { id: 'T1570', name: 'Lateral Tool Transfer', count: 20, trend: 'stable' },
      ]
    },
    {
      id: 'TA0010', name: 'Exfiltration', techniques: [
        { id: 'T1041', name: 'Exfil Over C2 Channel', count: 24, trend: 'up' },
        { id: 'T1567', name: 'Exfil Over Web Service', count: 17, trend: 'up' },
        { id: 'T1048', name: 'Exfil Over Alt Protocol', count: 11, trend: 'stable' },
      ]
    },
    {
      id: 'TA0040', name: 'Impact', techniques: [
        { id: 'T1486', name: 'Data Encrypted for Impact', count: 13, trend: 'up' },
        { id: 'T1489', name: 'Service Stop', count: 7, trend: 'down' },
        { id: 'T1529', name: 'System Shutdown/Reboot', count: 4, trend: 'stable' },
      ]
    },
  ]
};

export const networkTrafficData = [
  { time: '00:00', inbound: 1200, outbound: 800, malicious: 12 },
  { time: '02:00', inbound: 800, outbound: 500, malicious: 5 },
  { time: '04:00', inbound: 600, outbound: 400, malicious: 3 },
  { time: '06:00', inbound: 1100, outbound: 700, malicious: 8 },
  { time: '08:00', inbound: 3200, outbound: 2100, malicious: 25 },
  { time: '10:00', inbound: 4500, outbound: 3200, malicious: 42 },
  { time: '12:00', inbound: 4100, outbound: 2800, malicious: 38 },
  { time: '14:00', inbound: 4800, outbound: 3500, malicious: 55 },
  { time: '16:00', inbound: 3900, outbound: 2600, malicious: 31 },
  { time: '18:00', inbound: 2800, outbound: 1900, malicious: 22 },
  { time: '20:00', inbound: 2000, outbound: 1300, malicious: 18 },
  { time: '22:00', inbound: 1500, outbound: 1000, malicious: 15 },
];

export const alertsBySeverity = [
  { name: 'Critical', value: 42, color: '#ff1744' },
  { name: 'High', value: 87, color: '#ff6d00' },
  { name: 'Medium', value: 156, color: '#ffc400' },
  { name: 'Low', value: 234, color: '#00e676' },
];

export const topAttackedPorts = [
  { port: 22, service: 'SSH', attacks: 12450, trend: '+15%' },
  { port: 443, service: 'HTTPS', attacks: 8920, trend: '+8%' },
  { port: 3389, service: 'RDP', attacks: 7340, trend: '+22%' },
  { port: 445, service: 'SMB', attacks: 5670, trend: '-3%' },
  { port: 80, service: 'HTTP', attacks: 4200, trend: '+5%' },
  { port: 8080, service: 'HTTP-Alt', attacks: 3150, trend: '+12%' },
  { port: 1433, service: 'MSSQL', attacks: 2890, trend: '+7%' },
  { port: 25, service: 'SMTP', attacks: 2100, trend: '-1%' },
];

export const geoThreats = [
  { country: 'Russia', attacks: 3420, flag: '🇷🇺', percentage: 28 },
  { country: 'China', attacks: 2890, flag: '🇨🇳', percentage: 24 },
  { country: 'North Korea', attacks: 1560, flag: '🇰🇵', percentage: 13 },
  { country: 'Iran', attacks: 1120, flag: '🇮🇷', percentage: 9 },
  { country: 'USA', attacks: 890, flag: '🇺🇸', percentage: 7 },
  { country: 'Brazil', attacks: 670, flag: '🇧🇷', percentage: 6 },
  { country: 'India', attacks: 540, flag: '🇮🇳', percentage: 4 },
  { country: 'Others', attacks: 1110, flag: '🌍', percentage: 9 },
];

export const incidentTimeline = [
  { time: '08:12', event: 'C2 beacon detected from 10.0.1.45', severity: 'critical', icon: 'alert' },
  { time: '08:10', event: 'Data exfiltration attempt blocked', severity: 'high', icon: 'shield' },
  { time: '08:09', event: 'Ransomware behavior on endpoint WS-102', severity: 'critical', icon: 'skull' },
  { time: '08:05', event: 'DNS tunneling suspected - investigation started', severity: 'medium', icon: 'search' },
  { time: '08:02', event: 'Brute force SSH from 103.224.182.250', severity: 'high', icon: 'lock' },
  { time: '07:58', event: 'TOR usage policy violation - user jsmith', severity: 'low', icon: 'info' },
  { time: '07:55', event: 'Lateral movement: WS-010 → SRV-DC01', severity: 'critical', icon: 'alert' },
  { time: '07:50', event: 'Malware dropped via phishing email', severity: 'high', icon: 'mail' },
  { time: '07:45', event: 'Privilege escalation attempt on SRV-DB02', severity: 'medium', icon: 'key' },
  { time: '07:35', event: 'Zero-day exploit attempt against Exchange', severity: 'critical', icon: 'skull' },
];

export const pentestFindings = [
  { id: 'PT-001', title: 'SQL Injection in Login Form', severity: 'critical', status: 'open', cvss: 9.1, target: 'portal.corp.local', category: 'Web App' },
  { id: 'PT-002', title: 'Default Credentials on Admin Panel', severity: 'critical', status: 'remediated', cvss: 9.8, target: 'admin.corp.local', category: 'Authentication' },
  { id: 'PT-003', title: 'Missing HSTS Header', severity: 'low', status: 'open', target: 'www.corp.local', cvss: 3.1, category: 'Web App' },
  { id: 'PT-004', title: 'SMBv1 Enabled on File Server', severity: 'high', status: 'open', cvss: 8.1, target: 'SRV-FS01', category: 'Network' },
  { id: 'PT-005', title: 'Weak WiFi Encryption (WEP)', severity: 'high', status: 'remediated', cvss: 7.5, target: 'Guest-WiFi', category: 'Wireless' },
  { id: 'PT-006', title: 'LLMNR/NBT-NS Poisoning', severity: 'high', status: 'open', cvss: 7.8, target: 'Internal Network', category: 'Network' },
  { id: 'PT-007', title: 'XSS Stored in Forum Module', severity: 'medium', status: 'open', cvss: 6.1, target: 'intranet.corp.local', category: 'Web App' },
  { id: 'PT-008', title: 'Kerberoasting Possible', severity: 'high', status: 'open', cvss: 7.5, target: 'Active Directory', category: 'Identity' },
];

export const systemHealth = [
  { name: 'SIEM (Splunk)', status: 'operational', cpu: 67, memory: 78, eps: 12500 },
  { name: 'IDS/IPS (Suricata)', status: 'operational', cpu: 45, memory: 62, eps: 8900 },
  { name: 'EDR (CrowdStrike)', status: 'degraded', cpu: 89, memory: 91, eps: 5600 },
  { name: 'Firewall (Palo Alto)', status: 'operational', cpu: 34, memory: 55, eps: 15200 },
  { name: 'SOAR (Phantom)', status: 'operational', cpu: 22, memory: 38, eps: 3400 },
  { name: 'Threat Intel (MISP)', status: 'operational', cpu: 15, memory: 42, eps: 1200 },
  { name: 'Vuln Scanner (Nessus)', status: 'maintenance', cpu: 0, memory: 0, eps: 0 },
  { name: 'Sandbox (Cuckoo)', status: 'operational', cpu: 55, memory: 70, eps: 450 },
];

export const weeklyAlertTrend = [
  { day: 'Lun', critical: 35, high: 72, medium: 120, low: 180 },
  { day: 'Mar', critical: 42, high: 65, medium: 135, low: 195 },
  { day: 'Mer', critical: 28, high: 80, medium: 110, low: 170 },
  { day: 'Jeu', critical: 55, high: 90, medium: 145, low: 210 },
  { day: 'Ven', critical: 48, high: 78, medium: 130, low: 200 },
  { day: 'Sam', critical: 20, high: 45, medium: 80, low: 120 },
  { day: 'Dim', critical: 15, high: 38, medium: 65, low: 100 },
];
