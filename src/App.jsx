import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import AgentsPage from './pages/AgentsPage'
import CreateAgentPage from './pages/CreateAgentPage'
import AgentDetailPage from './pages/AgentDetailPage'
import WorkflowsPage from './pages/WorkflowsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ActivityLogsPage from './pages/ActivityLogsPage'
import SettingsPage from './pages/SettingsPage'
import DocumentationPage from './pages/DocumentationPage'

export default function App(){
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage/>} />
        <Route path="/agents" element={<AgentsPage/>} />
        <Route path="/agents/create" element={<CreateAgentPage/>} />
        <Route path="/agents/:id" element={<AgentDetailPage/>} />
        <Route path="/workflows" element={<WorkflowsPage/>} />
        <Route path="/analytics" element={<AnalyticsPage/>} />
        <Route path="/logs" element={<ActivityLogsPage/>} />
        <Route path="/settings" element={<SettingsPage/>} />
        <Route path="/docs" element={<DocumentationPage/>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
