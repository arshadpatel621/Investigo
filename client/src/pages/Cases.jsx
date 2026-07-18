import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Briefcase, 
  User, 
  Clock, 
  FileText, 
  X, 
  AlertOctagon, 
  ChevronRight,
  Database,
  Network
} from 'lucide-react'
import { mockCases, mockSuspects } from '../services/mockData'

function Cases() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [districtFilter, setDistrictFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [selectedCaseId, setSelectedCaseId] = useState(null)

  // Filters logic
  const filteredCases = mockCases.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.firNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter
    const matchesDistrict = districtFilter === 'All' || c.district === districtFilter
    const matchesSeverity = severityFilter === 'All' || c.severity === severityFilter

    return matchesSearch && matchesStatus && matchesDistrict && matchesSeverity
  })

  const selectedCase = mockCases.find(c => c.id === selectedCaseId)

  // Retrieve suspect details that belong to the active case
  const getCaseSuspects = (suspectIds) => {
    return mockSuspects.filter(s => suspectIds.includes(s.id))
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 relative overflow-hidden">
      
      {/* Case Table Panel */}
      <div className={`flex-1 flex flex-col glass-panel border border-slate-800 rounded-xl p-5 overflow-hidden transition-all duration-500 ${selectedCaseId ? 'mr-[380px]' : ''}`}>
        
        {/* Filters Header */}
        <div className="space-y-4 border-b border-slate-800 pb-4 mb-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search case title, description, FIR..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-900/60 border border-slate-800 focus:border-sky-500 rounded-lg text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-all font-mono"
              />
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
              <Database className="w-4 h-4 text-sky-400" />
              <span>LOGGED CASES: {filteredCases.length} OF {mockCases.length}</span>
            </div>
          </div>

          {/* Dropdown filters row */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full p-2 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-[10px] font-mono text-slate-300 focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Under Investigation">Under Investigation</option>
                <option value="Solved">Solved</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Precinct District</label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full p-2 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-[10px] font-mono text-slate-300 focus:outline-none"
              >
                <option value="All">All Districts</option>
                <option value="Bengaluru City">Bengaluru City</option>
                <option value="Mysuru City">Mysuru City</option>
                <option value="Hubballi-Dharwad">Hubballi-Dharwad</option>
                <option value="Mangaluru City">Mangaluru City</option>
                <option value="Kalaburagi">Kalaburagi</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] text-slate-500 font-mono uppercase mb-1">Severity</label>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="w-full p-2 bg-slate-900 border border-slate-800 focus:border-sky-500 rounded-lg text-[10px] font-mono text-slate-300 focus:outline-none"
              >
                <option value="All">All Severities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Case List Table */}
        <div className="flex-1 overflow-y-auto">
          {filteredCases.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                  <th className="py-3 px-4">Case / FIR ID</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">District</th>
                  <th className="py-3 px-4">Severity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredCases.map((c) => (
                  <tr 
                    key={c.id}
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`text-xs hover:bg-slate-900/40 cursor-pointer transition-all duration-300 group ${selectedCaseId === c.id ? 'bg-sky-500/5' : ''}`}
                  >
                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-200 group-hover:text-white transition-colors">{c.title}</div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">{c.firNumber}</div>
                    </td>
                    <td className="py-4 px-4 text-slate-400 font-mono">{c.category}</td>
                    <td className="py-4 px-4 text-slate-400">{c.district}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wide uppercase ${
                        c.severity === 'High' ? 'bg-red-500/15 text-red-400 border border-red-500/20' :
                        c.severity === 'Medium' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/20' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {c.severity}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`flex items-center gap-1.5 text-[10px] font-semibold ${
                        c.status === 'Solved' ? 'text-emerald-400' :
                        c.status === 'Under Investigation' ? 'text-amber-400' :
                        'text-red-400'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          c.status === 'Solved' ? 'bg-emerald-400' :
                          c.status === 'Under Investigation' ? 'bg-amber-400' :
                          'bg-red-500 animate-ping'
                        }`}></span>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all inline-block" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-20 text-slate-500">
              <Briefcase className="w-12 h-12 text-slate-700 mb-3" />
              <p className="text-sm font-mono">No matching case files found in KSP registry.</p>
            </div>
          )}
        </div>

      </div>

      {/* Case Details Right Drawer */}
      <div className={`absolute top-0 right-0 bottom-0 w-[360px] glass-panel border-l border-slate-800 bg-[#080d1a]/95 shadow-2xl p-5 flex flex-col justify-between transition-transform duration-500 z-10 ${
        selectedCaseId ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {selectedCase ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-4">
              <div>
                <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest">{selectedCase.id}</span>
                <h3 className="font-extrabold text-white text-sm truncate w-[260px]">{selectedCase.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedCaseId(null)}
                className="p-1 rounded bg-slate-900 border border-slate-850 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable details */}
            <div className="flex-1 overflow-y-auto space-y-5 pr-1 text-xs">
              
              {/* Description */}
              <div className="space-y-1.5">
                <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Summary Narrative</h4>
                <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-slate-850/60 font-sans">
                  {selectedCase.description}
                </p>
              </div>

              {/* General Metadata */}
              <div className="grid grid-cols-2 gap-3 bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                <div>
                  <span className="block text-[9px] text-slate-500 font-mono uppercase">Case Officer</span>
                  <span className="text-slate-300 font-medium">{selectedCase.officer}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-slate-500 font-mono uppercase">Filed Date</span>
                  <span className="text-slate-300 font-mono font-medium">{selectedCase.date}</span>
                </div>
              </div>

              {/* Connected Suspects */}
              <div className="space-y-2">
                <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-sky-400" />
                  Linked Suspects
                </h4>
                <div className="space-y-1.5">
                  {getCaseSuspects(selectedCase.suspects).map(suspect => (
                    <Link 
                      key={suspect.id}
                      to={`/network?suspect=${suspect.id}`}
                      className="flex items-center justify-between p-2.5 bg-slate-950/40 border border-slate-850 hover:border-slate-700 rounded-lg group transition-all"
                    >
                      <div>
                        <span className="font-semibold text-slate-300 group-hover:text-white transition-colors">{suspect.name}</span>
                        <span className="block text-[9px] font-mono text-slate-500">Alias: {suspect.alias}</span>
                      </div>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        suspect.status === 'In Custody' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' :
                        suspect.status === 'Wanted' ? 'bg-red-500/10 text-red-400 border border-red-500/25' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {suspect.status}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Evidence Registry */}
              <div className="space-y-2">
                <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <AlertOctagon className="w-3.5 h-3.5 text-amber-500" />
                  Evidence Inventory
                </h4>
                <div className="space-y-1">
                  {selectedCase.evidence.map(ev => (
                    <div key={ev.id} className="flex justify-between p-2 bg-slate-900/30 border border-slate-850 rounded text-[11px] font-mono">
                      <span className="text-slate-300">{ev.name}</span>
                      <span className="text-[9px] text-slate-500 uppercase">{ev.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Case Action Log / Timeline */}
              <div className="space-y-3">
                <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  Investigation Timeline
                </h4>
                <div className="relative border-l border-slate-850 pl-4 ml-2 space-y-4">
                  {selectedCase.timeline.map((event, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-800 border-2 border-[#080d1a] ring-2 ring-sky-500/20"></span>
                      <div className="text-[9px] font-mono text-sky-400">{event.date}</div>
                      <div className="font-semibold text-slate-300">{event.label}</div>
                      <div className="text-slate-400 leading-relaxed text-[11px] mt-0.5">{event.text}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Sticky Actions at bottom */}
            <div className="border-t border-slate-850 pt-4 mt-4 grid grid-cols-2 gap-2">
              <Link
                to={`/network`}
                className="py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all"
              >
                <Network className="w-4 h-4 text-purple-400" />
                <span>LINK MAP</span>
              </Link>
              
              <Link
                to={`/reports?case=${selectedCase.id}`}
                className="py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider cursor-pointer transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>BRIEFING</span>
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-full text-slate-500">
            <Briefcase className="w-10 h-10 mb-2" />
            <p className="text-xs">No active file selected.</p>
          </div>
        )}
      </div>

    </div>
  )
}

export default Cases
