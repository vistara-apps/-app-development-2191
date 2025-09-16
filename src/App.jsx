import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Projects } from './pages/Projects'
import { Deployments } from './pages/Deployments'
import { Insights } from './pages/Insights'
import { Integrations } from './pages/Integrations'
import { AppProvider } from './contexts/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/deployments" element={<Deployments />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/integrations" element={<Integrations />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App