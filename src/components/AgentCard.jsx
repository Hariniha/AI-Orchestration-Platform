import React from 'react'

export default function AgentCard({agent}){
  return (
    <div className="card relative hover:shadow-md transition transform hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-text-secondary">{agent.type}</div>
          <div className="text-lg font-semibold">{agent.name}</div>
        </div>
        <div className={`w-3 h-3 rounded-full mt-1 ${agent.status==='running'? 'bg-[color:#15803D]': agent.status==='failed'? 'bg-[color:#DC2626]': 'bg-[color:#D97706]'}`}></div>
      </div>
      <div className="text-sm text-text-secondary mt-3">Last active: {agent.lastActive}</div>
      <div className="mt-4 flex gap-2">
        <button className="text-sm text-text-secondary px-3 py-1 border rounded">View</button>
        <button className="text-sm text-text-secondary px-3 py-1 border rounded">Pause</button>
      </div>
    </div>
  )
}
