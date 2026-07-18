import { useState } from 'react'
import { Shield, Lock, UserCheck, AlertTriangle, Fingerprint } from 'lucide-react'

function Login({ onLogin }) {
  const [badgeId, setBadgeId] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [isBiometricPending, setIsBiometricPending] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const success = onLogin(badgeId, pin)
    if (!success) {
      setError('ACCESS DENIED: Invalid Badge ID or Cryptographic PIN. Attempt logged.')
    }
  }

  const triggerBiometric = () => {
    setIsBiometricPending(true)
    setError('')
    setTimeout(() => {
      // Auto-fill and login with mock biometric scan
      setBadgeId('KSP-2026')
      setPin('9999')
      setIsBiometricPending(false)
      onLogin('KSP-2026', '9999')
    }, 1800)
  }

  return (
    <div className="min-h-screen bg-[#050811] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative cyber grids in the background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,25,80,0.15),transparent_70%)]"></div>
      <div className="absolute top-10 left-10 w-96 h-96 bg-sky-500/5 rounded-full filter blur-[100px]"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[100px]"></div>

      {/* Login Card */}
      <div className="w-full max-w-md glass-panel border border-slate-800 rounded-2xl p-8 relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {/* Police Branding Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center border border-sky-500/30 mb-4 animate-pulse">
            <Shield className="w-9 h-9 text-sky-400 filter drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest">INVESTIGO</h1>
          <p className="text-[10px] text-sky-400 font-mono tracking-widest uppercase mt-1">
            KARNATAKA STATE POLICE • CRIME INTEL
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-sky-500/50 to-transparent mt-3"></div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3 bg-red-950/30 border border-red-800/40 text-red-300 rounded-lg text-xs flex items-start gap-2.5 leading-relaxed font-mono">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-[10px] text-slate-400 font-mono tracking-wider mb-1.5 uppercase">
              Investigator Badge ID
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                <UserCheck className="w-4 h-4" />
              </span>
              <input
                type="text"
                required
                value={badgeId}
                onChange={(e) => setBadgeId(e.target.value)}
                placeholder="KSP-2026-BLR"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-sky-500 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 font-mono tracking-wider mb-1.5 uppercase">
              Cryptographic PIN / Pass
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 focus:border-sky-500 rounded-lg text-sm text-slate-200 placeholder-slate-600 focus:outline-none transition-all font-mono tracking-widest"
              />
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-[9px] text-slate-500 font-mono select-none">
                Hint: badge: admin / pin: admin
              </span>
              <span className="text-[9px] text-slate-500 font-mono select-none">
                or badge: KSP-2026 / pin: 9999
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(56,189,248,0.2)] hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all cursor-pointer border border-sky-400/25"
          >
            AUTHORIZE ACCESS
          </button>
        </form>

        <div className="relative my-6 text-center">
          <hr className="border-slate-800" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0d1222] px-3 text-[10px] text-slate-500 font-mono select-none">
            OR BIOMETRIC
          </span>
        </div>

        {/* Biometric Mock button */}
        <button
          onClick={triggerBiometric}
          disabled={isBiometricPending}
          className="w-full py-3 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white rounded-lg border border-slate-800 hover:border-slate-700 flex items-center justify-center gap-2.5 text-xs font-mono transition-all cursor-pointer disabled:opacity-50"
        >
          <Fingerprint className={`w-5 h-5 text-sky-400 ${isBiometricPending ? 'animate-ping' : ''}`} />
          <span>
            {isBiometricPending ? 'AUTHENTICATING SCAN...' : 'SCAN BIOMETRIC KEYCARD'}
          </span>
        </button>

        {/* Footer Warning */}
        <div className="mt-8 pt-4 border-t border-slate-800/80 text-center select-none">
          <p className="text-[9px] text-slate-500 leading-relaxed font-mono">
            WARNING: AUTHORIZED PERSONNEL ONLY. ALL ACTIONS ARE LOGGED AND MONITORED UNDER IT ACT SEC 66 & OFFICIAL POLICE SECRECY PROTOCOLS.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
