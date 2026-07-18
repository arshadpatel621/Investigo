import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

function Layout({ onLogout }) {
  return (
    <div className="min-h-screen bg-[#070b14] flex text-slate-100">
      {/* Persistent Navigation Sidebar */}
      <Sidebar onLogout={onLogout} />

      {/* Main Panel Content Area */}
      <div className="flex-1 flex flex-col pl-64">
        {/* Top Operational Header */}
        <Header />

        {/* Dynamic Route Render Container */}
        <main className="flex-1 pt-16 p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
