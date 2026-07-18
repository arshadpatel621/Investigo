import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Cases from './pages/Cases'
import Network from './pages/Network'
import AIChat from './pages/AIChat'
import Analytics from './pages/Analytics'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Layout from './components/layout/Layout'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if investigator session is active
    const authStatus = localStorage.getItem('ksp_investigo_auth')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (badgeNumber, password) => {
    // Simple mock credential check (Badge: KSP-2026, PIN: 9999)
    if ((badgeNumber === 'KSP-2026' && password === '9999') || (badgeNumber === 'admin' && password === 'admin')) {
      localStorage.setItem('ksp_investigo_auth', 'true')
      localStorage.setItem('ksp_investigo_badge', badgeNumber === 'KSP-2026' ? 'KSP-2026-BLR' : 'KSP-ADMIN-HQ')
      localStorage.setItem('ksp_investigo_name', badgeNumber === 'KSP-2026' ? 'Inspector R. Gowda' : 'ACP S. Patil')
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const handleLogout = () => {
    localStorage.removeItem('ksp_investigo_auth')
    localStorage.removeItem('ksp_investigo_badge')
    localStorage.removeItem('ksp_investigo_name')
    setIsAuthenticated(false)
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        } 
      />
      <Route 
        path="/" 
        element={
          isAuthenticated ? (
            <Layout onLogout={handleLogout} />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="cases" element={<Cases />} />
        <Route path="network" element={<Network />} />
        <Route path="chat" element={<AIChat />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
