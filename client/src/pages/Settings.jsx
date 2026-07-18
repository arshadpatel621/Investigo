import { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  User, 
  ShieldAlert, 
  Server, 
  Volume2, 
  Key, 
  Save, 
  Lock
} from 'lucide-react'

function Settings() {
  const investigatorName = localStorage.getItem('ksp_investigo_name') || 'Inspector R. Gowda'
  const investigatorBadge = localStorage.getItem('ksp_investigo_badge') || 'KSP-2026-BLR'

  const [stationName, setStationName] = useState('Hubballi Cyber Crime Division')
  const [alprToggled, setAlprToggled] = useState(true)
  const [catalystConnected, setCatalystConnected] = useState(true)
  const [audioToggled, setAudioToggled] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      
      <div className="glass-panel border border-slate-800 rounded-xl p-5">
        <h3 className="font-bold text-white tracking-wide text-sm flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
          <SettingsIcon className="w-4 h-4 text-sky-400" />
          Investigo System Configuration
        </h3>

        <form onSubmit={handleSave} className="space-y-5 text-xs">
          {saved && (
            <div className="p-3 bg-emerald-950/20 border border-emerald-800/30 text-emerald-400 rounded-lg font-mono">
              SYSTEM PARAMETERS UPDATED SUCCESSFULLY.
            </div>
          )}

          {/* Section 1: Investigator Profile */}
          <div className="space-y-3">
            <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4 text-sky-400" />
              Officer Profile Registry
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Active Name</label>
                <input
                  type="text"
                  disabled
                  value={investigatorName}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800/80 rounded-lg text-slate-400 font-mono focus:outline-none opacity-60"
                />
              </div>
              <div>
                <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Badge Identification ID</label>
                <input
                  type="text"
                  disabled
                  value={investigatorBadge}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800/80 rounded-lg text-slate-400 font-mono focus:outline-none opacity-60"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Station Precinct Name</label>
                <input
                  type="text"
                  value={stationName}
                  onChange={(e) => setStationName(e.target.value)}
                  className="w-full p-2.5 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-slate-200 font-mono focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Alert parameters */}
          <div className="space-y-3 pt-3 border-t border-slate-850">
            <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-500" />
              Incident Broadcasting & Audio
            </h4>
            <div className="space-y-2.5">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox"
                  checked={alprToggled}
                  onChange={(e) => setAlprToggled(e.target.checked)}
                  className="w-4 h-4 bg-slate-900 border-slate-800 rounded focus:ring-sky-500 text-sky-500" 
                />
                <div>
                  <span className="block text-slate-200 font-medium">Automatic License Plate Recognition (ALPR) Alerts</span>
                  <span className="block text-[9px] text-slate-500 font-mono">Stream real-time suspect vehicle movements to Header.</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox"
                  checked={audioToggled}
                  onChange={(e) => setAudioToggled(e.target.checked)}
                  className="w-4 h-4 bg-slate-900 border-slate-800 rounded focus:ring-sky-500 text-sky-500" 
                />
                <div>
                  <span className="block text-slate-200 font-medium">Agent Audio Cues</span>
                  <span className="block text-[9px] text-slate-500 font-mono">Enable audio feedback sounds for chatbot responses.</span>
                </div>
              </label>
            </div>
          </div>

          {/* Section 3: Connection status */}
          <div className="space-y-3 pt-3 border-t border-slate-850">
            <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Server className="w-4 h-4 text-purple-400" />
              Zoho Catalyst Project Backend Link
            </h4>
            <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-lg flex items-center justify-between">
              <div className="font-mono">
                <span className="block text-[9px] text-slate-500">PROJECT ID</span>
                <span className="text-slate-350">ksp-crime-intelligence (52868000000025002)</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-sky-500/10 rounded text-[9px] font-mono text-sky-400 font-bold border border-sky-500/25">
                CONNECTED
              </div>
            </div>
          </div>

          {/* Section 4: Crypto authorization */}
          <div className="space-y-3 pt-3 border-t border-slate-850">
            <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
              <Key className="w-4 h-4 text-pink-400" />
              Investigator Cryptographic Signatures
            </h4>
            <div className="p-3 bg-slate-950/40 border border-slate-850 rounded-lg flex items-center gap-3">
              <Lock className="w-5 h-5 text-slate-600 shrink-0" />
              <div className="font-mono overflow-hidden">
                <span className="block text-[9px] text-slate-500">DIGITAL ACCESS TOKEN KEY</span>
                <span className="text-[10px] text-slate-400 truncate block">sha256:d89a74421b87652c771a7d65b991b10a456...</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-bold tracking-widest uppercase cursor-pointer transition-all flex items-center justify-center gap-1.5 border border-sky-500/25"
          >
            <Save className="w-4 h-4" />
            <span>SAVE PARAMETERS</span>
          </button>
        </form>
      </div>

    </div>
  )
}

export default Settings
