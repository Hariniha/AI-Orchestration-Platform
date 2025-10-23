import React, { useState } from 'react'
import Button from '../components/Button'
import { PauseIcon, PlayIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function AgentDetailPage(){
  const [tab, setTab] = useState('overview')
  
  return (
    <div>
      <div className="card mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-[color:#15803D]/10 flex items-center justify-center text-2xl">🤖</div>
            <div>
              <h1 className="text-2xl font-bold">Data Harvester</h1>
              <div className="text-sm text-text-secondary">Web Scraper • Created 2 weeks ago</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full bg-[color:#15803D]/10 text-[color:#15803D] text-sm font-medium">Running</div>
            <Button variant="secondary"><PauseIcon className="w-4 h-4 inline mr-1"/>Pause</Button>
            <Button variant="secondary"><TrashIcon className="w-4 h-4 inline mr-1"/>Delete</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card">
          <div className="text-sm text-text-secondary">Total Tasks</div>
          <div className="text-2xl font-semibold mt-1">1,234</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Success Rate</div>
          <div className="text-2xl font-semibold mt-1">98%</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Avg Response</div>
          <div className="text-2xl font-semibold mt-1">2.3s</div>
        </div>
        <div className="card">
          <div className="text-sm text-text-secondary">Credits Used</div>
          <div className="text-2xl font-semibold mt-1">4,210</div>
        </div>
      </div>

      <div className="border-b border-[color:#F3F2F2] mb-6">
        <div className="flex gap-6">
          {['overview','configuration','logs','performance','settings'].map(t=> (
            <button key={t} onClick={()=> setTab(t)} className={`pb-3 text-sm font-medium ${tab===t? 'border-b-2 border-[color:#15803D] text-[color:#15803D]': 'text-text-secondary'}`}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {tab==='overview' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-3">Current Status</h3>
            <div className="text-sm text-text-secondary">Agent is actively processing tasks...</div>
            <div className="mt-3 w-full bg-[color:#F3F2F2] rounded-full h-2">
              <div className="h-2 bg-[color:#15803D] rounded-full" style={{width:'65%'}}></div>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-3">Recent Tasks</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-[color:#FAFAF9] rounded">
                <div className="text-sm">Task #1234</div>
                <div className="text-xs text-text-secondary">Completed 2m ago</div>
              </div>
              <div className="flex items-center justify-between p-2 bg-[color:#FAFAF9] rounded">
                <div className="text-sm">Task #1233</div>
                <div className="text-xs text-text-secondary">Completed 5m ago</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab==='logs' && (
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <input className="border rounded px-3 py-2 flex-1" placeholder="Search logs..." />
            <Button variant="secondary">Export</Button>
          </div>
          <div className="space-y-2 font-mono text-xs">
            <div className="p-2 bg-[color:#FAFAF9] rounded">[2025-10-23 15:05:06] INFO - Task started</div>
            <div className="p-2 bg-[color:#FAFAF9] rounded">[2025-10-23 15:05:08] INFO - Processing data...</div>
            <div className="p-2 bg-[color:#FAFAF9] rounded">[2025-10-23 15:05:12] SUCCESS - Task completed</div>
          </div>
        </div>
      )}

      {tab==='configuration' && (
        <div className="card">
          <h3 className="font-semibold mb-3">Model Settings</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-text-secondary">AI Model</span> <span>GPT-4</span></div>
            <div className="flex justify-between"><span className="text-text-secondary">Temperature</span> <span>0.7</span></div>
            <div className="flex justify-between"><span className="text-text-secondary">Max Tokens</span> <span>2048</span></div>
          </div>
          <div className="mt-4">
            <Button variant="secondary">Edit Configuration</Button>
          </div>
        </div>
      )}
    </div>
  )
}
