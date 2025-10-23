import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import MetricCard from '../components/MetricCard'
import AgentCard from '../components/AgentCard'
import Button from '../components/Button'
import { PlayIcon, CheckCircleIcon, ShieldCheckIcon, ServerIcon } from '@heroicons/react/24/outline'

const sampleAgents = [
  {name:'Data Harvester', type:'Web Scraper', status:'running', lastActive:'2m ago'},
  {name:'Summarizer', type:'Content Generator', status:'paused', lastActive:'1h ago'},
  {name:'ETL Worker', type:'Data Processor', status:'failed', lastActive:'3d ago'},
]

export default function DashboardPage(){
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}!</h1>
          <div className="text-sm text-text-secondary mt-1">{new Date().toLocaleString()}</div>
        </div>
        <div>
          <Button onClick={() => navigate('/agents/create')}>+ Create New Agent</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <MetricCard title="Active Agents" value="3" icon={<PlayIcon className="w-6 h-6"/>} trend="+5% since last week" />
        <MetricCard title="Tasks Completed" value="12,342" icon={<CheckCircleIcon className="w-6 h-6"/>} trend="+2%" />
        <MetricCard title="Success Rate" value="98%" icon={<ShieldCheckIcon className="w-6 h-6"/>} trend="Stable" />
        <MetricCard title="API Usage" value="42k / 100k" icon={<ServerIcon className="w-6 h-6"/>} trend="42%" />
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <a className="text-sm text-text-secondary">View All</a>
        </div>
        <div className="space-y-2">
          <div className="p-3 bg-white border rounded text-sm">Data Harvester executed task <span className="text-text-secondary">(scrape-site)</span> — 2 minutes ago</div>
          <div className="p-3 bg-white border rounded text-sm">Summarizer saved summary — 1 hour ago</div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Your Active Agents</h2>
          <div className="text-sm text-text-secondary">Filter: All</div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {sampleAgents.map(a=> <AgentCard key={a.name} agent={a} />)}
        </div>
      </div>
    </div>
  )
}
