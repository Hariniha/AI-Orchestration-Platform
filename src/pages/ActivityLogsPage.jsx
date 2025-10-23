import React, { useState } from 'react'
import Button from '../components/Button'
import Badge from '../components/Badge'

const sampleLogs = [
  {id: 1, timestamp: '2025-10-23 15:05:12', level: 'info', agent: 'Data Harvester', message: 'Task #1234 started successfully', details: 'Web scraping task initiated for target URL'},
  {id: 2, timestamp: '2025-10-23 15:05:08', level: 'success', agent: 'Summarizer', message: 'Task #1233 completed', details: 'Summary generated with 95% confidence'},
  {id: 3, timestamp: '2025-10-23 15:04:45', level: 'warning', agent: 'ETL Worker', message: 'High memory usage detected', details: 'Memory usage at 85%, consider scaling'},
  {id: 4, timestamp: '2025-10-23 15:04:12', level: 'error', agent: 'ETL Worker', message: 'Task #1232 failed', details: 'Connection timeout after 30s'},
  {id: 5, timestamp: '2025-10-23 15:03:45', level: 'info', agent: 'Data Harvester', message: 'Rate limit checked', details: 'Current rate: 45 requests/minute'},
]

export default function ActivityLogsPage(){
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const levelColors = {
    info: 'default',
    success: 'success',
    warning: 'warning',
    error: 'danger'
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Activity Logs</h1>
          <div className="text-sm text-text-secondary">Monitor all agent activities and system events</div>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary">Export Logs</Button>
          <Button variant="secondary">Configure Alerts</Button>
        </div>
      </div>

      <div className="card mb-6">
        <div className="flex items-center gap-3 mb-4">
          <input 
            className="border rounded px-3 py-2 flex-1" 
            placeholder="Search logs..." 
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
          />
          <select 
            className="border rounded px-3 py-2"
            value={filter}
            onChange={(e)=> setFilter(e.target.value)}
          >
            <option value="all">All Levels</option>
            <option value="info">Info</option>
            <option value="success">Success</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
          <input type="date" className="border rounded px-3 py-2" />
        </div>

        <div className="border-t pt-4">
          <div className="space-y-3">
            {sampleLogs.map(log=> (
              <div key={log.id} className="p-4 bg-[color:#FAFAF9] rounded-lg hover:bg-[color:#F5F5F4] transition">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Badge variant={levelColors[log.level]}>{log.level.toUpperCase()}</Badge>
                    <span className="text-sm font-medium">{log.agent}</span>
                  </div>
                  <span className="text-xs text-text-secondary font-mono">{log.timestamp}</span>
                </div>
                <div className="text-sm text-text-primary mb-1">{log.message}</div>
                <div className="text-xs text-text-secondary">{log.details}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t">
          <div className="text-sm text-text-secondary">Showing 5 of 1,234 logs</div>
          <div className="flex gap-2">
            <Button variant="secondary">Previous</Button>
            <Button variant="secondary">Next</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="card">
          <div className="text-sm text-text-secondary">Total Logs</div>
          <div className="text-2xl font-semibold mt-1">1,234</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Errors (24h)</div>
          <div className="text-2xl font-semibold mt-1 text-[color:#DC2626]">3</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Warnings (24h)</div>
          <div className="text-2xl font-semibold mt-1 text-[color:#D97706]">12</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Success Rate</div>
          <div className="text-2xl font-semibold mt-1 text-[color:#15803D]">98.2%</div>
        </div>
      </div>
    </div>
  )
}
