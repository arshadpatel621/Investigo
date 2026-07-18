import { useState } from 'react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  LineChart,
  Line
} from 'recharts'
import { 
  BarChart3, 
  PieChart as PieIcon, 
  TrendingUp, 
  MapPin, 
  Clock, 
  Database,
  Download
} from 'lucide-react'
import { districtStats, mockCases } from '../services/mockData'

function Analytics() {
  const [timeframe, setTimeframe] = useState('6M')

  // Calculate crime category counts
  const categoryCounts = mockCases.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1
    return acc
  }, {})

  const categoryData = Object.keys(categoryCounts).map(cat => ({
    name: cat,
    value: categoryCounts[cat]
  }))

  // Custom colors for charts matching KSP dark theme
  const COLORS = ['#38bdf8', '#818cf8', '#a78bfa', '#f472b6', '#fb7185']

  // Mock monthly trends
  const monthlyData = [
    { month: 'Jan', cases: 45, solved: 30 },
    { month: 'Feb', cases: 52, solved: 38 },
    { month: 'Mar', cases: 49, solved: 35 },
    { month: 'Apr', cases: 63, solved: 42 },
    { month: 'May', cases: 58, solved: 44 },
    { month: 'Jun', cases: 72, solved: 50 },
    { month: 'Jul', cases: 88, solved: 55 }
  ]

  // Mock hourly distribution
  const hourlyData = [
    { hour: '00:00', incidents: 25 },
    { hour: '04:00', incidents: 12 },
    { hour: '08:00', incidents: 18 },
    { hour: '12:00', incidents: 30 },
    { hour: '16:00', incidents: 42 },
    { hour: '20:00', incidents: 55 },
    { hour: '23:00', incidents: 38 }
  ]

  const totalRegistered = districtStats.reduce((acc, curr) => acc + curr.cases, 0)
  const totalSolved = districtStats.reduce((acc, curr) => acc + curr.solved, 0)
  const avgSolvedRate = ((totalSolved / totalRegistered) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-xl border border-slate-800">
        <div>
          <h3 className="font-bold text-white tracking-wide text-sm flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-sky-400" />
            Precinct Statistical & Predictive Insights
          </h3>
          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">
            AI-driven stats mapping crime registries across Karnataka State
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select 
            value={timeframe} 
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-[10px] font-mono text-slate-300 focus:outline-none focus:border-sky-500"
          >
            <option value="1M">Last Month</option>
            <option value="6M">Last 6 Months</option>
            <option value="1Y">Last Year</option>
          </select>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded text-[10px] font-mono text-slate-300 cursor-pointer transition-all">
            <Download className="w-3.5 h-3.5" />
            <span>EXPORT CSV</span>
          </button>
        </div>
      </div>

      {/* Stats summary row */}
      <div className="grid grid-cols-3 gap-4 text-xs font-mono">
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-850">
          <span className="block text-[9px] text-slate-500 uppercase">Statewide Cases Logged</span>
          <span className="text-lg font-black text-slate-200">{totalRegistered}</span>
        </div>
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-850">
          <span className="block text-[9px] text-slate-500 uppercase">Resolved Cases</span>
          <span className="text-lg font-black text-emerald-400">{totalSolved}</span>
        </div>
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-850">
          <span className="block text-[9px] text-slate-500 uppercase">Statewide Solve Rate</span>
          <span className="text-lg font-black text-sky-400">{avgSolvedRate}%</span>
        </div>
      </div>

      {/* Grid of charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Monthly Trends */}
        <div className="glass-panel border border-slate-800 rounded-xl p-5 h-80 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-sky-400" />
            Monthly Incident Filing vs. Solved Curve
          </h4>
          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#94a3b8' }} />
                <Legend />
                <Area type="monotone" dataKey="cases" name="Cases Filed" stroke="#38bdf8" fillOpacity={1} fill="url(#colorCases)" />
                <Area type="monotone" dataKey="solved" name="Cases Solved" stroke="#34d399" fillOpacity={1} fill="url(#colorSolved)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: District Comparison */}
        <div className="glass-panel border border-slate-800 rounded-xl p-5 h-80 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-purple-400" />
            District Wise Performance Comparison
          </h4>
          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#94a3b8' }} />
                <Legend />
                <Bar dataKey="cases" name="Logged" fill="#818cf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="solved" name="Solved" fill="#34d399" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Category Breakdown */}
        <div className="glass-panel border border-slate-800 rounded-xl p-5 h-80 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
            <PieIcon className="w-4 h-4 text-pink-400" />
            Incident Distribution by Category
          </h4>
          <div className="flex-1 w-full flex items-center">
            <div className="w-1/2 h-full text-[10px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#94a3b8' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Custom Legend to make it look premium */}
            <div className="w-1/2 space-y-2 text-xs font-mono pl-4 border-l border-slate-850">
              {categoryData.map((entry, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                    <span>{entry.name}</span>
                  </div>
                  <span className="font-bold text-white">{entry.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 4: Time Correlation */}
        <div className="glass-panel border border-slate-800 rounded-xl p-5 h-80 flex flex-col justify-between">
          <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" />
            Diurnal Crime Density (Time Range analysis)
          </h4>
          <div className="flex-1 w-full text-[10px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="hour" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#94a3b8' }} />
                <Legend />
                <Line type="monotone" dataKey="incidents" name="Reported Incidents" stroke="#fb7185" strokeWidth={2} dot={{ fill: '#fb7185' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Analytics
