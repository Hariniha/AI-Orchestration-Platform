import React from 'react'
import Button from '../components/Button'

const sampleWorkflows = [
  {name:'Content Pipeline', status:'running', agents:3, completionRate:95},
  {name:'Data ETL Flow', status:'paused', agents:2, completionRate:100},
]

export default function WorkflowsPage(){
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Workflows</h1>
          <div className="text-sm text-text-secondary">Create and manage multi-agent workflows</div>
        </div>
        <div>
          <Button>+ Create Workflow</Button>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <button className="px-4 py-2 rounded bg-[color:#15803D]/10 text-[color:#15803D] text-sm font-medium">All Workflows</button>
        <button className="px-4 py-2 rounded text-sm text-text-secondary">Active</button>
        <button className="px-4 py-2 rounded text-sm text-text-secondary">Templates</button>
        <button className="px-4 py-2 rounded text-sm text-text-secondary">Archived</button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {sampleWorkflows.map(w=> (
          <div key={w.name} className="card hover:shadow-md transition">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold">{w.name}</h3>
                <div className="text-xs text-text-secondary mt-1">{w.agents} agents • {w.completionRate}% completion rate</div>
              </div>
              <div className={`w-3 h-3 rounded-full ${w.status==='running'? 'bg-[color:#15803D]': 'bg-[color:#D97706]'}`}></div>
            </div>
            <div className="my-4 flex items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-[color:#15803D]/10 flex items-center justify-center text-xs">A1</div>
              <div className="text-text-secondary">→</div>
              <div className="w-12 h-12 rounded-full bg-[color:#15803D]/10 flex items-center justify-center text-xs">A2</div>
              <div className="text-text-secondary">→</div>
              <div className="w-12 h-12 rounded-full bg-[color:#15803D]/10 flex items-center justify-center text-xs">A3</div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="secondary" className="flex-1">View</Button>
              <Button variant="secondary" className="flex-1">Edit</Button>
              <Button className="flex-1">Run Now</Button>
            </div>
          </div>
        ))}
      </div>

      {sampleWorkflows.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🔗</div>
          <h3 className="font-semibold mb-2">No workflows yet</h3>
          <div className="text-sm text-text-secondary mb-4">Create your first workflow to connect multiple agents</div>
          <Button>Create Workflow</Button>
        </div>
      )}
    </div>
  )
}
