import React from 'react'
import AgentCard from '../components/AgentCard'
import Button from '../components/Button'

const sampleAgents = [
  {name:'Data Harvester', type:'Web Scraper', status:'running', lastActive:'2m ago'},
  {name:'Summarizer', type:'Content Generator', status:'paused', lastActive:'1h ago'},
  {name:'ETL Worker', type:'Data Processor', status:'failed', lastActive:'3d ago'},
]

export default function AgentsPage(){
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">AI Agents</h1>
          <div className="text-sm text-text-secondary">Manage and monitor your AI agents</div>
        </div>
        <div className="flex items-center gap-3">
          <input className="border rounded px-3 py-2" placeholder="Search agents..." />
          <Button>+ Create New Agent</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {sampleAgents.map(a=> <AgentCard key={a.name} agent={a} />)}
      </div>
    </div>
  )
}
