import React, { useState } from 'react'
import Button from '../components/Button'

export default function CreateAgentPage(){
  const [step, setStep] = useState(1)
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Create New Agent</h1>
        <div className="text-sm text-text-secondary">Configure and launch your AI agent</div>
      </div>
      
      <div className="flex items-center gap-4 mb-8">
        {[1,2,3,4].map(s=> (
          <div key={s} className={`flex items-center gap-2 ${s<=step? 'text-[color:#15803D]': 'text-text-secondary'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${s<=step? 'border-[color:#15803D]': 'border-[color:#D6D3D1]'}`}>{s}</div>
            <div className="text-sm">{['Basic Info','Configuration','Tools','Review'][s-1]}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <div className="card">
            {step===1 && (
              <div className="space-y-4">
                <h3 className="font-semibold">Basic Information</h3>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Agent Name</label>
                  <input className="w-full border rounded px-3 py-2" placeholder="My Agent" />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Description</label>
                  <textarea className="w-full border rounded px-3 py-2" rows="3" placeholder="What does this agent do?"></textarea>
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Agent Type</label>
                  <select className="w-full border rounded px-3 py-2">
                    <option>Data Processor</option>
                    <option>Web Scraper</option>
                    <option>Content Generator</option>
                    <option>Task Automator</option>
                  </select>
                </div>
              </div>
            )}
            {step===2 && (
              <div className="space-y-4">
                <h3 className="font-semibold">Configuration</h3>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">AI Model</label>
                  <select className="w-full border rounded px-3 py-2">
                    <option>GPT-4</option>
                    <option>Claude</option>
                    <option>Custom</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">Creativity Level</label>
                  <input type="range" className="w-full" />
                </div>
                <div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">Enable Memory</span>
                  </label>
                </div>
              </div>
            )}
            <div className="mt-6 flex gap-2">
              {step>1 && <Button variant="secondary" onClick={()=> setStep(step-1)}>Back</Button>}
              {step<4 && <Button onClick={()=> setStep(step+1)}>Next</Button>}
              {step===4 && <Button>Create & Launch Agent</Button>}
            </div>
          </div>
        </div>

        <div className="col-span-1">
          <div className="card">
            <h3 className="font-semibold mb-3">Agent Preview</h3>
            <div className="text-sm text-text-secondary">Live preview appears here as you configure</div>
            <div className="mt-4 p-4 bg-[color:#FAFAF9] rounded">
              <div className="text-xs text-text-secondary">Agent Name</div>
              <div className="font-medium">My Agent</div>
              <div className="mt-2 text-xs text-text-secondary">Type: Data Processor</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
