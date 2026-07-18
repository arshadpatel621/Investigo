import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { 
  Bell, 
  Search, 
  ShieldAlert, 
  FileCheck,
  Server,
  User
} from 'lucide-react'

function Header() {
  const location = useLocation()
  const [showNotifications, setShowNotifications] = useState(false)
  
  // Dynamic page title based on path
  const getPageTitle = () => {
    const path = location.pathname.substring(1)
    if (!path) return 'Command Center'
    const name = path.charAt(0).toUpperCase() + path.slice(1)
    if (name === 'Chat') return 'Investigo AI Intelligence Chat'
    if (name === 'Network') return 'Link Analysis Node Network'
    if (name === 'Cases') return 'Case Registry Records'
    return name
  }

  // Mock critical real-time alerts
  const alerts = [
    { id: 1, type: 'critical', text: 'ALPR Alert: Vehicle KA-03-MJ-5678 crossed Koramangala Toll Plaza.' },
    { id: 2, type: 'high', text: 'New FIR registered: Cyber Phishing Syndicate in Hubballi.' },
    { id: 3, type: 'info', text: 'Mule bank account statements frozen for case #0112.' }
  ]

  return (
    <header className="h-16 border-b border-slate-800 glass-panel flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-20">
      {/* Dynamic Title */}
      <div>
        <h2 className="text-lg font-bold text-white tracking-wide">{getPageTitle()}</h2>
        <p className="text-[10px] text-slate-400 font-mono -mt-1 uppercase tracking-wider">
          KSP Intranet Node • Sec-Level 3
        </p>
      </div>

      {/* Search and Alert Center */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative w-72">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search cases, suspects, vehicles..."
            className="w-full pl-9 pr-4 py-1.5 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-all duration-300 font-mono"
          />
        </div>

        {/* Security Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-full select-none">
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[9px] text-emerald-400 font-mono font-bold tracking-widest uppercase">SECURE LINK</span>
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-slate-900"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 glass-panel border border-slate-800 rounded-xl shadow-2xl p-4 z-50">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <h3 className="text-xs font-bold text-slate-200 tracking-wide flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  REALTIME SECURE ALERTS
                </h3>
                <span className="text-[9px] font-mono text-slate-400 bg-slate-850 px-2 py-0.5 rounded">3 NEW</span>
              </div>
              <div className="space-y-2.5 max-h-60 overflow-y-auto">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-2.5 rounded-lg border text-[11px] leading-relaxed font-mono ${
                      alert.type === 'critical'
                        ? 'bg-red-500/10 border-red-500/20 text-red-300'
                        : alert.type === 'high'
                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                        : 'bg-sky-500/10 border-sky-500/20 text-sky-300'
                    }`}
                  >
                    <p className="font-semibold mb-0.5 uppercase text-[9px] tracking-wider">
                      {alert.type} Broadcast
                    </p>
                    <p className="text-slate-300 font-sans">{alert.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
