import { useState, useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType
} from 'reactflow'
import 'reactflow/dist/style.css'
import { 
  ShieldAlert, 
  User, 
  Phone, 
  Car, 
  MapPin, 
  Fingerprint,
  Info,
  Maximize2,
  Search,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import { networkGraphData, mockSuspects, mockCases } from '../services/mockData'

// Node rendering component for distinct node categories
const NodeVisualizer = ({ id, type, label, onClick }) => {
  const getIcon = () => {
    switch (type) {
      case 'suspect':
        return <User className="w-4 h-4 text-rose-400" />
      case 'phone':
        return <Phone className="w-4 h-4 text-sky-400" />
      case 'vehicle':
        return <Car className="w-4 h-4 text-indigo-400" />
      default:
        return <ShieldAlert className="w-4 h-4 text-amber-400" />
    }
  }

  const getBorderColor = () => {
    switch (type) {
      case 'suspect': return 'border-rose-500/40 hover:border-rose-400 focus:border-rose-400'
      case 'phone': return 'border-sky-500/40 hover:border-sky-400 focus:border-sky-400'
      case 'vehicle': return 'border-indigo-500/40 hover:border-indigo-400 focus:border-indigo-400'
      default: return 'border-amber-500/40 hover:border-amber-400 focus:border-amber-400'
    }
  }

  const getBgGlow = () => {
    switch (type) {
      case 'suspect': return 'shadow-[0_0_12px_rgba(244,63,94,0.15)]'
      case 'phone': return 'shadow-[0_0_12px_rgba(56,189,248,0.15)]'
      case 'vehicle': return 'shadow-[0_0_12px_rgba(99,102,241,0.15)]'
      default: return 'shadow-[0_0_12px_rgba(245,158,11,0.15)]'
    }
  }

  return (
    <div 
      onClick={onClick}
      className={`p-3 bg-slate-950/90 border rounded-xl flex items-center gap-3 w-52 select-none cursor-pointer transition-all duration-300 ${getBorderColor()} ${getBgGlow()}`}
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-slate-900 border border-slate-800`}>
        {getIcon()}
      </div>
      <div className="overflow-hidden">
        <span className="block text-[8px] text-slate-500 font-mono uppercase tracking-wider">{id}</span>
        <span className="block text-xs font-bold text-slate-200 truncate group-hover:text-white">{label}</span>
      </div>
    </div>
  )
}

function Network() {
  const [searchParams, setSearchParams] = useSearchParams()
  const suspectQuery = searchParams.get('suspect')

  const [selectedNode, setSelectedNode] = useState(null)
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [searchQuery, setSearchQuery] = useState('')

  // Handle node selection inside side panel
  const handleNodeSelect = useCallback((nodeId, nodeType) => {
    if (nodeType === 'suspect') {
      const suspect = mockSuspects.find(s => s.id === nodeId)
      if (suspect) setSelectedNode({ type: 'suspect', data: suspect })
    } else if (nodeType === 'incident') {
      const incident = mockCases.find(c => c.id === nodeId)
      if (incident) setSelectedNode({ type: 'incident', data: incident })
    } else if (nodeType === 'phone') {
      // Find suspect associated with phone
      const suspect = mockSuspects.find(s => s.phone.includes(nodeId) || s.phone === nodeId)
      setSelectedNode({ type: 'attribute', data: { title: 'Phone Registration', val: nodeId, owner: suspect ? suspect.name : 'Unknown Suspect' } })
    } else if (nodeType === 'vehicle') {
      const suspect = mockSuspects.find(s => s.vehicle === nodeId)
      setSelectedNode({ type: 'attribute', data: { title: 'Vehicle License Plate', val: nodeId, owner: suspect ? suspect.name : 'Unknown Suspect' } })
    }
  }, [])

  // Initializing nodes and edges mapping
  useEffect(() => {
    const formattedNodes = networkGraphData.nodes.map(node => ({
      id: node.id,
      position: node.position,
      data: { 
        label: (
          <NodeVisualizer 
            id={node.id} 
            type={node.type} 
            label={node.label} 
            onClick={() => handleNodeSelect(node.id, node.type)} 
          />
        ) 
      },
      style: {
        background: 'transparent',
        border: 'none',
        padding: 0
      }
    }))

    const formattedEdges = networkGraphData.edges.map(edge => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      label: edge.label,
      animated: true,
      style: { stroke: '#334155', strokeWidth: 1.5 },
      labelStyle: { fill: '#94a3b8', fontSize: 8, fontFamily: 'monospace', fontWeight: 600 },
      labelBgStyle: { fill: '#070b14', fillOpacity: 0.8 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#334155',
      }
    }))

    setNodes(formattedNodes)
    setEdges(formattedEdges)
  }, [setNodes, setEdges, handleNodeSelect])

  // Handle routing queries (like link clicks from Cases or Chat pages)
  useEffect(() => {
    if (suspectQuery) {
      handleNodeSelect(suspectQuery, 'suspect')
    }
  }, [suspectQuery, handleNodeSelect])

  // Filter graph view by search input
  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchQuery) return
    const match = mockSuspects.find(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.alias.toLowerCase().includes(searchQuery.toLowerCase()))
    if (match) {
      handleNodeSelect(match.id, 'suspect')
      setSearchParams({ suspect: match.id })
    }
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6 relative overflow-hidden">
      
      {/* ReactFlow Canvas Panel */}
      <div className="flex-1 glass-panel border border-slate-800 rounded-xl relative overflow-hidden flex flex-col">
        {/* Search floating panel */}
        <form onSubmit={handleSearchSubmit} className="absolute top-4 left-4 z-10 w-64 flex gap-2">
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-3 flex items-center text-slate-500">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Search suspect node..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 focus:border-sky-500 rounded-lg text-[10px] text-slate-200 placeholder-slate-500 focus:outline-none transition-all font-mono"
            />
          </div>
          <button type="submit" className="px-3 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-[10px] font-mono cursor-pointer transition-all border border-sky-500/20">
            LOCATE
          </button>
        </form>

        {/* Network instructions banner */}
        <div className="absolute top-4 right-4 z-10 bg-slate-950/80 border border-slate-800 px-3 py-1.5 rounded-lg text-[9px] font-mono text-slate-400 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
          <span>Interactive Map: Drag nodes to rearrange and test link pathways.</span>
        </div>

        {/* Flow Provider */}
        <div className="flex-1 w-full h-full bg-[#0d131f]">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
            attributionPosition="bottom-right"
          >
            <Background color="#1e293b" gap={16} size={1} />
            <Controls />
            <MiniMap 
              nodeColor={(n) => {
                // Approximate coloring for minimap
                return '#38bdf8'
              }}
              maskColor="rgba(7, 11, 20, 0.7)"
              style={{ background: '#0b0f19', border: '1px solid rgba(255, 255, 255, 0.05)' }}
            />
          </ReactFlow>
        </div>
      </div>

      {/* Node Details Sidebar Panel */}
      <div className="w-[360px] glass-panel border border-slate-800 rounded-xl p-5 flex flex-col justify-between overflow-y-auto">
        {selectedNode ? (
          <div className="space-y-5 text-xs">
            
            {/* Suspect Node Layout */}
            {selectedNode.type === 'suspect' && (
              <>
                <div className="border-b border-slate-800 pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest">{selectedNode.data.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[8px] font-mono font-bold border ${
                      selectedNode.data.status === 'In Custody' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                      selectedNode.data.status === 'Wanted' ? 'bg-red-500/10 border-red-500/20 text-red-400 animate-pulse' :
                      'bg-slate-800 border-slate-700 text-slate-400'
                    }`}>
                      {selectedNode.data.status}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-white">{selectedNode.data.name}</h3>
                  {selectedNode.data.alias && (
                    <span className="text-[10px] text-slate-400 font-mono">Alias: "{selectedNode.data.alias}"</span>
                  )}
                </div>

                <div className="space-y-4">
                  {/* Danger score indicator */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1.5 uppercase">
                      <span>Predictive Risk Score</span>
                      <span className={selectedNode.data.riskScore > 75 ? 'text-red-400 font-bold' : 'text-amber-400'}>
                        {selectedNode.data.riskScore}% RISK
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${selectedNode.data.riskScore > 75 ? 'bg-red-500' : 'bg-amber-500'}`} 
                        style={{ width: `${selectedNode.data.riskScore}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Suspect Bio Info */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Investigative Registry</h4>
                    <div className="space-y-1.5 font-mono text-[11px] leading-relaxed">
                      <div className="flex justify-between py-1 border-b border-slate-900">
                        <span className="text-slate-500">Age</span>
                        <span className="text-slate-300 font-semibold">{selectedNode.data.age} Years</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-900">
                        <span className="text-slate-500">Phone Trace</span>
                        <span className="text-slate-300 font-semibold">{selectedNode.data.phone}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-900">
                        <span className="text-slate-500">Vehicle Registered</span>
                        <span className="text-slate-300 font-semibold">{selectedNode.data.vehicle || 'None'}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-900">
                        <span className="text-slate-500">Gang Affiliation</span>
                        <span className="text-slate-300 font-semibold truncate max-w-[180px]">{selectedNode.data.gang}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-500">Precinct Address</span>
                        <span className="text-slate-300 text-right truncate max-w-[180px]">{selectedNode.data.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Connected Cases */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Associated Cases</h4>
                    <div className="space-y-1">
                      {selectedNode.data.cases.map(caseId => {
                        const matchedCase = mockCases.find(c => c.id === caseId)
                        return (
                          <div key={caseId} className="flex justify-between items-center p-2 bg-slate-950/40 border border-slate-850 rounded text-[11px] font-mono">
                            <span className="text-slate-300 truncate max-w-[180px]">{matchedCase ? matchedCase.title : caseId}</span>
                            <span className="text-[9px] text-sky-400">{caseId}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Incident Node Layout */}
            {selectedNode.type === 'incident' && (
              <>
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest">{selectedNode.data.id}</span>
                  <h3 className="text-base font-extrabold text-white">{selectedNode.data.title}</h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Status:</span>
                    <span className="text-[10px] font-bold text-amber-400">{selectedNode.data.status}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-500 font-mono uppercase">Case Summary</span>
                    <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded-lg border border-slate-850/60 font-sans">
                      {selectedCase ? selectedCase.description : selectedNode.data.description}
                    </p>
                  </div>
                  <div className="font-mono text-[11px] space-y-1.5">
                    <div className="flex justify-between py-1 border-b border-slate-900">
                      <span className="text-slate-500">Officer</span>
                      <span className="text-slate-300">{selectedNode.data.officer}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-900">
                      <span className="text-slate-500">District</span>
                      <span className="text-slate-300">{selectedNode.data.district}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">FIR Reference</span>
                      <span className="text-slate-300">{selectedNode.data.firNumber}</span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Other Attributes Layout */}
            {selectedNode.type === 'attribute' && (
              <>
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest">Metadata Leaf Node</span>
                  <h3 className="text-sm font-extrabold text-white">{selectedNode.data.title}</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-center font-mono">
                    <span className="block text-[10px] text-slate-500 mb-1">Value</span>
                    <span className="text-base font-extrabold text-sky-400 tracking-wide">{selectedNode.data.val}</span>
                  </div>
                  <div className="font-mono text-[11px] space-y-1.5">
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Registered Owner</span>
                      <span className="text-slate-300 font-semibold">{selectedNode.data.owner}</span>
                    </div>
                  </div>
                </div>
              </>
            )}

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center h-full text-slate-500 py-12">
            <Maximize2 className="w-8 h-8 mb-2 text-slate-700 animate-pulse" />
            <p className="text-xs font-mono">Select nodes inside the canvas diagram to map relational linkages.</p>
          </div>
        )}

        {/* Action button at bottom */}
        {selectedNode && selectedNode.type === 'suspect' && (
          <button 
            onClick={() => {
              // Highlight nodes in some custom way or download/generate report
            }}
            className="w-full mt-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-[10px] font-bold tracking-widest uppercase cursor-pointer transition-all"
          >
            FLAG SUSPECT INTERNALLY
          </button>
        )}
      </div>

    </div>
  )
}

export default Network
