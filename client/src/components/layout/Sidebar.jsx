import { NavLink } from 'react-router-dom'
import { 
  Shield, 
  LayoutDashboard, 
  Briefcase, 
  Network as NetworkIcon, 
  MessageSquareText, 
  BarChart3, 
  FileText, 
  Settings as SettingsIcon, 
  LogOut,
  Fingerprint
} from 'lucide-react'

function Sidebar({ onLogout }) {
  const investigatorName = localStorage.getItem('ksp_investigo_name') || 'Inspector R. Gowda'
  const investigatorBadge = localStorage.getItem('ksp_investigo_badge') || 'KSP-2026-BLR'

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Crime Cases', path: '/cases', icon: Briefcase },
    { name: 'Link Analysis', path: '/network', icon: NetworkIcon },
    { name: 'Investigo AI Chat', path: '/chat', icon: MessageSquareText },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Reports', path: '/reports', icon: FileText },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ]

  return (
    <aside className="w-64 glass-panel border-r border-slate-800 flex flex-col h-screen fixed left-0 top-0 z-30">
      {/* Platform Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
        <Shield className="w-8 h-8 text-sky-400 filter drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
        <div>
          <span className="font-bold text-lg tracking-wider text-white">INVESTIGO</span>
          <span className="block text-[9px] text-sky-400 font-medium tracking-widest uppercase">KSP Crime Intel</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 shadow-[inset_0_0_12px_rgba(56,189,248,0.05)]'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border border-transparent'
                }`
              }
            >
              <Icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Profile Card & Logout */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-3 mb-4 p-2 bg-slate-900/60 rounded-lg border border-slate-800">
          <div className="w-9 h-9 rounded-full bg-sky-500/10 flex items-center justify-center border border-sky-500/30">
            <Fingerprint className="w-5 h-5 text-sky-400" />
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-semibold text-slate-200 truncate">{investigatorName}</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] text-slate-400 font-mono font-medium truncate">{investigatorBadge}</span>
            </div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-red-950/20 hover:bg-red-950/40 text-red-400 hover:text-red-300 border border-red-900/25 hover:border-red-900/40 text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>TERMINATE SESSION</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
