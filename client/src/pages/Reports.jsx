import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { 
  FileText, 
  Printer, 
  Download, 
  User, 
  Calendar, 
  ShieldAlert, 
  CheckSquare,
  AlertOctagon,
  TrendingUp,
  Award
} from 'lucide-react'
import { mockCases, mockSuspects } from '../services/mockData'

function Reports() {
  const [searchParams] = useSearchParams()
  const caseQuery = searchParams.get('case')

  const [selectedCaseId, setSelectedCaseId] = useState('')
  const [notes, setNotes] = useState('')
  const [isGenerated, setIsGenerated] = useState(false)

  useEffect(() => {
    if (caseQuery) {
      setSelectedCaseId(caseQuery)
    }
  }, [caseQuery])

  const handleGenerate = (e) => {
    e.preventDefault()
    if (!selectedCaseId) return
    setIsGenerated(true)
  }

  const activeCase = mockCases.find(c => c.id === selectedCaseId)
  
  const getCaseSuspects = (suspectIds) => {
    return mockSuspects.filter(s => suspectIds.includes(s.id))
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Report Generator Input Form - Hidden when printing */}
      <div className="glass-panel border border-slate-800 rounded-xl p-5 print:hidden">
        <h3 className="font-bold text-white tracking-wide text-sm flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
          <FileText className="w-4 h-4 text-sky-400" />
          State Police Briefing Generator
        </h3>
        
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1.5">Select Case File</label>
              <select
                value={selectedCaseId}
                onChange={(e) => {
                  setSelectedCaseId(e.target.value)
                  setIsGenerated(false)
                }}
                required
                className="w-full p-2.5 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-xs font-mono text-slate-200 focus:outline-none"
              >
                <option value="">-- Choose Active Case File --</option>
                {mockCases.map(c => (
                  <option key={c.id} value={c.id}>{c.id} - {c.title}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1.5">Security Clearance Label</label>
              <select
                required
                className="w-full p-2.5 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-xs font-mono text-slate-200 focus:outline-none"
              >
                <option value="confidential">CONFIDENTIAL // KSP INTERNAL USE</option>
                <option value="secret">SECRET // CLASS 3 ACCESS ONLY</option>
                <option value="topsecret">TOP SECRET // EYES ONLY</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] text-slate-400 font-mono uppercase mb-1.5">Investigator Additional Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter supplemental details, field notes, or raid summaries to append..."
              rows={3}
              className="w-full p-2.5 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-xs text-slate-200 placeholder-slate-600 focus:outline-none font-mono"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-bold tracking-widest uppercase cursor-pointer transition-all shadow-[0_0_15px_rgba(56,189,248,0.15)]"
          >
            COMPILE OFFICIAL BRIEFING
          </button>
        </form>
      </div>

      {/* Generated Report Sheet */}
      {isGenerated && activeCase ? (
        <div className="space-y-4">
          
          {/* Action Row - Hidden when printing */}
          <div className="flex justify-end gap-2 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 rounded-lg text-xs font-mono text-slate-350 cursor-pointer transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>PRINT REPORT</span>
            </button>
            <button
              className="flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white border border-sky-500/25 rounded-lg text-xs font-mono font-semibold cursor-pointer transition-all"
            >
              <Download className="w-4 h-4" />
              <span>EXPORT PDF</span>
            </button>
          </div>

          {/* Printable Document Container */}
          <div className="bg-white text-slate-900 p-8 rounded-xl border border-slate-300 shadow-xl font-serif relative overflow-hidden print:p-0 print:border-none print:shadow-none">
            {/* Watermark background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
              <Award className="w-[450px] h-[450px]" />
            </div>

            {/* Document Header */}
            <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-6">
              <div className="space-y-1">
                <span className="block text-[10px] font-mono font-extrabold tracking-widest uppercase text-slate-650">OFFICIAL INTELLIGENCE DIVISION REPORT</span>
                <h1 className="text-xl font-bold tracking-tight text-slate-900 uppercase">KARNATAKA STATE POLICE HEADQUARTERS</h1>
                <p className="text-[10px] font-mono text-slate-500">
                  Infopath Node: BLR-INTEL-090 • SEC Clearance Level 3
                </p>
              </div>
              <div className="text-right font-mono text-[10px] text-slate-600 space-y-0.5">
                <div>DATE: {new Date().toLocaleDateString()}</div>
                <div>REPORT ID: KSP-R-{activeCase.id}</div>
                <div className="font-extrabold text-red-600">CONFIDENTIAL</div>
              </div>
            </div>

            {/* Document Details Grid */}
            <div className="grid grid-cols-2 gap-6 text-xs mb-6 border-b border-slate-200 pb-6">
              <div>
                <span className="block font-mono font-bold text-slate-500 uppercase text-[9px] mb-1">Subject Case File</span>
                <span className="text-sm font-bold text-slate-900">{activeCase.title}</span>
                <span className="block font-mono text-[10px] text-slate-600 mt-0.5">FIR: {activeCase.firNumber}</span>
              </div>
              <div>
                <span className="block font-mono font-bold text-slate-500 uppercase text-[9px] mb-1">Assigned Investigator</span>
                <span className="text-sm font-bold text-slate-900">{activeCase.officer}</span>
                <span className="block text-[10px] text-slate-600 font-mono mt-0.5">District Precinct: {activeCase.district}</span>
              </div>
            </div>

            {/* Section 1: Executive Summary */}
            <div className="space-y-2 mb-6">
              <h3 className="font-mono font-bold text-slate-900 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-slate-700" />
                I. EXECUTIVE SUMMARY NARRATIVE
              </h3>
              <p className="text-xs leading-relaxed text-slate-800 text-justify">
                {activeCase.description}
              </p>
            </div>

            {/* Section 2: Suspect Profile Directory */}
            <div className="space-y-3 mb-6">
              <h3 className="font-mono font-bold text-slate-900 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-700" />
                II. SUSPECT PROFILES DIRECTORY
              </h3>
              <div className="space-y-3">
                {getCaseSuspects(activeCase.suspects).map(sus => (
                  <div key={sus.id} className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
                    <div className="flex justify-between font-bold mb-1">
                      <span className="text-slate-900">{sus.name} (Alias: "{sus.alias}")</span>
                      <span className="font-mono text-[10px] text-slate-600">ID: {sus.id} • STATUS: {sus.status}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-600 mt-2">
                      <div>AGE: {sus.age}</div>
                      <div>PHONE: {sus.phone}</div>
                      <div>VEHICLE: {sus.vehicle || 'None'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Evidence Inventory */}
            <div className="space-y-2 mb-6">
              <h3 className="font-mono font-bold text-slate-900 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1.5">
                <AlertOctagon className="w-3.5 h-3.5 text-slate-700" />
                III. SEIZED EVIDENCE INVENTORY
              </h3>
              <ul className="space-y-1 list-disc pl-4 text-xs text-slate-850">
                {activeCase.evidence.map(ev => (
                  <li key={ev.id}>
                    <strong className="font-mono text-[10px]">{ev.id}</strong> - {ev.name} (Type: {ev.type})
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 4: Supplemental Notes */}
            {notes && (
              <div className="space-y-2 mb-8">
                <h3 className="font-mono font-bold text-slate-900 uppercase text-[10px] tracking-wider border-b border-slate-200 pb-1 flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5 text-slate-700" />
                  IV. INVESTIGATOR SUPPLEMENTAL FIELD NOTES
                </h3>
                <p className="text-xs leading-relaxed text-slate-800 text-justify font-sans bg-slate-50 p-3 border border-slate-200 rounded">
                  {notes}
                </p>
              </div>
            )}

            {/* Signatures */}
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-200 text-xs font-mono text-slate-600">
              <div className="space-y-8">
                <div className="border-b border-slate-400 w-44 h-5"></div>
                <div>SIGNATURE OF CASE OFFICER</div>
              </div>
              <div className="text-right space-y-8">
                <div className="border-b border-slate-400 w-44 h-5 ml-auto"></div>
                <div>KSP COMMAND DIVISION AUDIT</div>
              </div>
            </div>

          </div>
        </div>
      ) : (
        isGenerated && (
          <div className="p-8 text-center text-slate-500 font-mono text-xs">
            Failed to parse report file. Please reselect case file.
          </div>
        )
      )}

    </div>
  )
}

export default Reports
