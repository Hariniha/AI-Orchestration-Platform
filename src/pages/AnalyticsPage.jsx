import React from 'react'
import Button from '../components/Button'

export default function AnalyticsPage(){
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Analytics & Reports</h1>
          <div className="text-sm text-text-secondary">Performance insights and metrics</div>
        </div>
        <div className="flex gap-3">
          <select className="border rounded px-3 py-2 text-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
          <Button variant="secondary">Export Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="card">
          <div className="text-sm text-text-secondary">Total Agents</div>
          <div className="text-2xl font-semibold mt-1">12</div>
          <div className="text-xs text-[color:#15803D] mt-2">+2 this week</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Tasks Completed</div>
          <div className="text-2xl font-semibold mt-1">45.2K</div>
          <div className="text-xs text-[color:#15803D] mt-2">+12%</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Avg Success Rate</div>
          <div className="text-2xl font-semibold mt-1">97.8%</div>
          <div className="text-xs text-text-secondary mt-2">Stable</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">API Credits</div>
          <div className="text-2xl font-semibold mt-1">125K</div>
          <div className="text-xs text-text-secondary mt-2">62.5% used</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Cost Savings</div>
          <div className="text-2xl font-semibold mt-1">$2,340</div>
          <div className="text-xs text-[color:#15803D] mt-2">+8%</div>
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="font-semibold mb-4">Usage Overview</h3>
        <div className="h-64 bg-[color:#FAFAF9] rounded flex items-center justify-center text-text-secondary">
          [Chart: Agent Activity Over Time]
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Top Performing Agents</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-[color:#FAFAF9] rounded">
              <div className="text-sm font-medium">Data Harvester</div>
              <div className="text-sm text-text-secondary">4,521 tasks</div>
            </div>
            <div className="flex items-center justify-between p-2 bg-[color:#FAFAF9] rounded">
              <div className="text-sm font-medium">Summarizer</div>
              <div className="text-sm text-text-secondary">3,102 tasks</div>
            </div>
            <div className="flex items-center justify-between p-2 bg-[color:#FAFAF9] rounded">
              <div className="text-sm font-medium">ETL Worker</div>
              <div className="text-sm text-text-secondary">2,890 tasks</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold mb-3">Resource Usage</h3>
          <div className="h-48 bg-[color:#FAFAF9] rounded flex items-center justify-center text-text-secondary">
            [Pie Chart: Resource Distribution]
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Activity Heatmap</h3>
        <div className="h-32 bg-[color:#FAFAF9] rounded flex items-center justify-center text-text-secondary">
          [Heatmap: Activity by Day/Hour]
        </div>
      </div>
    </div>
  )
}
