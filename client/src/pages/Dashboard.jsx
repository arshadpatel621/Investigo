import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  ShieldAlert, 
  MapPin, 
  Activity, 
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  MessageSquare,
  Network
} from 'lucide-react'
import { mockCases, mockSuspects, districtStats } from '../services/mockData'

function Dashboard() {
  const [selectedDistrict, setSelectedDistrict] = useState(null)

  // Critical dashboard metrics calculations
  const totalCases = mockCases.length
  const activeCasesCount = mockCases.filter(c => c.status !== 'Solved').length
  const wantedSuspectsCount = mockSuspects.filter(s => s.status === 'Wanted').length
  const solvedRate = ((mockCases.filter(c => c.status === 'Solved').length / totalCases) * 100).toFixed(1)

  // Hardcoded coordinates for a stylized interactive SVG map representing Karnataka districts
  const mapDistricts = [
    { name: 'Kalaburagi', x: 260, y: 50, risk: 'Medium', color: 'text-amber-500', fill: 'rgba(245, 158, 11, 0.2)' },
    { name: 'Belagavi', x: 100, y: 150, risk: 'Medium', color: 'text-amber-500', fill: 'rgba(245, 158, 11, 0.2)' },
    { name: 'Hubballi-Dharwad', x: 150, y: 220, risk: 'High', color: 'text-red-500', fill: 'rgba(239, 68, 68, 0.2)' },
    { name: 'Mangaluru City', x: 80, y: 400, risk: 'High', color: 'text-red-500', fill: 'rgba(239, 68, 68, 0.2)' },
    { name: 'Mysuru City', x: 200, y: 460, risk: 'Medium', color: 'text-amber-500', fill: 'rgba(245, 158, 11, 0.15)' },
    { name: 'Bengaluru City', x: 280, y: 430, risk: 'Critical', color: 'text-red-600 font-bold', fill: 'rgba(220, 38, 38, 0.35)', pulsing: true }
  ]

  const getDistrictDetails = (name) => {
    return districtStats.find(d => d.name === name) || { cases: 0, solved: 0, rate: 0 }
  }

  // Recent system logs
  const systemLogs = [
    { time: '02:45 AM', type: 'ALPR', text: 'KA-03-MJ-5678 (KTM RC 390) spotted crossing Koramangala toll booth.', urgency: 'critical' },
    { time: 'Yesterday', type: 'DATABASE', text: 'Case files updated: digital evidence SIM cards indexed for KA-2026-0042.', urgency: 'normal' },
    { time: 'Yesterday', type: 'ARREST', text: 'Suspect Kiran Kumar moved from Hubballi Central PS to Judicial Custody.', urgency: 'high' },
    { time: '15 Jul 2026', type: 'INTEL', text: 'ACP Smitha Patil requested Wiretap warrant for phone (+91 94480 98765).', urgency: 'normal' }
  ]

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="glass-card rounded-xl p-5 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Active Investigations</span>
            <h3 className="text-2xl font-black text-white">{activeCasesCount} <span className="text-xs font-normal text-slate-400">/ {totalCases}</span></h3>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +1 logged this week
            </span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card rounded-xl p-5 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Wanted Suspects</span>
            <h3 className="text-2xl font-black text-white">{wantedSuspectsCount} <span className="text-xs font-normal text-slate-400">active warrants</span></h3>
            <span className="text-[10px] text-amber-400 font-mono flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> 2 flagged high-threat
            </span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card rounded-xl p-5 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">HQ Threat Level</span>
            <h3 className="text-2xl font-black text-red-400 tracking-wide">CRITICAL</h3>
            <span className="text-[10px] text-red-400 font-mono flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 animate-pulse" /> Cyber attack threat level: elevated
            </span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 animate-pulse">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card rounded-xl p-5 border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-all duration-300">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Case Solved Rate</span>
            <h3 className="text-2xl font-black text-white">{solvedRate}%</h3>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +2.1% compared to last Q
            </span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Map & Live Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Interactive Hotspot Map Panel */}
        <div className="lg:col-span-2 glass-panel border border-slate-800 rounded-xl p-5 flex flex-col h-[520px]">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div>
              <h3 className="font-bold text-white tracking-wide text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400" />
                AI-Driven Crime Hotspot Predictor Map
              </h3>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                Click district nodes to load local precinct intelligence
              </p>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-mono text-slate-400">
              <span className="inline-block w-2.5 h-2.5 bg-red-600 rounded-full animate-ping"></span>
              <span>LIVE ALERTS ACTIVE</span>
            </div>
          </div>

          <div className="flex-1 flex flex-col md:flex-row gap-6 items-center">
            {/* SVG Visualizer */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-slate-950/60 rounded-xl border border-slate-850 p-4 relative h-full min-h-[300px]">
              <svg className="w-full h-full max-h-[350px]" viewBox="0 0 400 550" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated Karnataka Boundaries */}
                <path d="M 220 20 L 300 60 L 260 120 L 200 130 L 150 180 L 170 240 L 120 280 L 140 320 L 70 380 L 80 440 L 150 460 L 190 530 L 250 510 L 340 450 L 310 380 L 330 300 L 280 250 L 300 180 L 230 140 Z" 
                  fill="#0c1322" stroke="#1e293b" strokeWidth="2" strokeDasharray="3 3" />
                
                {/* Hoverable Points / District Indicators */}
                {mapDistricts.map((dist) => (
                  <g 
                    key={dist.name} 
                    className="cursor-pointer group"
                    onClick={() => setSelectedDistrict(dist.name)}
                  >
                    {/* Ring glow */}
                    <circle cx={dist.x} cy={dist.y} r={dist.pulsing ? "15" : "8"} 
                      className={`${dist.pulsing ? 'animate-pulse text-red-500' : 'text-sky-500'} opacity-30`} 
                      fill="currentColor" />
                    {/* Center point */}
                    <circle cx={dist.x} cy={dist.y} r={dist.pulsing ? "6" : "4"} 
                      className={`${dist.pulsing ? 'text-red-500 fill-red-500' : 'text-sky-400 fill-sky-400'} group-hover:fill-sky-300 transition-colors`} 
                      fill="currentColor" />
                    {/* Name Label */}
                    <text x={dist.x + 10} y={dist.y + 4} fill="#94a3b8" fontSize="9" className="font-mono group-hover:fill-white font-semibold transition-all select-none">
                      {dist.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Sidebar Details for Selected District */}
            <div className="w-full md:w-1/2 flex flex-col justify-between h-full bg-slate-900/30 p-4 rounded-xl border border-slate-850/50">
              {selectedDistrict ? (
                <div className="space-y-4">
                  <div className="border-b border-slate-800 pb-2">
                    <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest">Selected Precinct</span>
                    <h4 className="text-base font-extrabold text-white">{selectedDistrict}</h4>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850">
                      <span className="block text-[9px] text-slate-500 uppercase">Case Count</span>
                      <span className="text-sm font-bold text-slate-200">{getDistrictDetails(selectedDistrict).cases}</span>
                    </div>
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850">
                      <span className="block text-[9px] text-slate-500 uppercase">Solved Cases</span>
                      <span className="text-sm font-bold text-emerald-400">{getDistrictDetails(selectedDistrict).solved}</span>
                    </div>
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850 col-span-2">
                      <span className="block text-[9px] text-slate-500 uppercase">Pre-solved Clearance Rate</span>
                      <span className="text-sm font-bold text-sky-400">{getDistrictDetails(selectedDistrict).rate}%</span>
                    </div>
                  </div>

                  <div className="p-3 bg-sky-950/10 border border-sky-900/30 text-[11px] rounded text-sky-300 leading-relaxed font-mono">
                    <strong>AI Recommendation</strong>: {selectedDistrict === 'Bengaluru City' ? 'Increase late-night patrols along Koramangala 80 Feet Road. Implement high alert on cryptocurrency-linked mobile numbers.' : 'Cross-reference local burglary records with suspect Kiran Kumar\'s call records.'}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center h-full py-12 text-slate-500">
                  <MapPin className="w-8 h-8 text-slate-600 mb-2" />
                  <p className="text-xs font-mono">Select a district node on the map to visualize predictive analysis and precinct statistics.</p>
                </div>
              )}

              {/* Legend */}
              <div className="border-t border-slate-850/80 pt-3 mt-4 text-[9px] font-mono text-slate-500 flex justify-between">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-600"></span> Critical Risk</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500"></span> High Risk</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400"></span> Stable</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Feed & Quick Actions */}
        <div className="space-y-6 flex flex-col justify-between">
          {/* Live System Log */}
          <div className="glass-panel border border-slate-800 rounded-xl p-5 flex flex-col h-[340px]">
            <h3 className="font-bold text-white tracking-wide text-sm flex items-center gap-2 border-b border-slate-800 pb-3 mb-3">
              <Activity className="w-4 h-4 text-emerald-400" />
              Live Intel Operations Feed
            </h3>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {systemLogs.map((log, index) => (
                <div key={index} className="flex gap-2 text-xs border-b border-slate-900 pb-2 last:border-b-0">
                  <div className="text-[10px] text-slate-500 font-mono shrink-0 pt-0.5">{log.time}</div>
                  <div>
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[8px] font-mono mr-1.5 uppercase ${
                      log.urgency === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      log.urgency === 'high' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-slate-800 text-slate-400'
                    }`}>
                      {log.type}
                    </span>
                    <span className="text-slate-300 text-[11px] leading-relaxed">{log.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="glass-panel border border-slate-800 rounded-xl p-5">
            <h3 className="font-bold text-white tracking-wide text-sm border-b border-slate-800 pb-3 mb-4">
              Intelligence Actions
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link 
                to="/chat" 
                className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-sky-500/30 rounded-lg flex flex-col items-center justify-center text-center gap-2 group transition-all text-slate-300 hover:text-white"
              >
                <MessageSquare className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-[10px] uppercase tracking-wider">AI Search</span>
              </Link>
              
              <Link 
                to="/network" 
                className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-sky-500/30 rounded-lg flex flex-col items-center justify-center text-center gap-2 group transition-all text-slate-300 hover:text-white"
              >
                <Network className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="font-semibold text-[10px] uppercase tracking-wider">Link Maps</span>
              </Link>
              
              <Link 
                to="/cases" 
                className="p-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-sky-500/30 rounded-lg flex flex-col items-center justify-center text-center gap-2 group transition-all text-slate-300 hover:text-white col-span-2"
              >
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-[10px] uppercase tracking-widest">Browse Case Registry</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
