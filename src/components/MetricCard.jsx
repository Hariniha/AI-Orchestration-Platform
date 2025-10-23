import React from 'react'

export default function MetricCard({title, value, icon, trend}){
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-text-secondary">{title}</div>
          <div className="text-2xl font-semibold mt-1">{value}</div>
        </div>
        <div className="text-[color:#57534E]">{icon}</div>
      </div>
      {trend && <div className="text-sm text-text-secondary mt-3">{trend}</div>}
    </div>
  )
}
