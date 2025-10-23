import React from 'react'
import { BookOpenIcon, RocketLaunchIcon, CodeBracketIcon, CpuChipIcon } from '@heroicons/react/24/outline'

const docSections = [
  {
    title: 'Getting Started',
    icon: RocketLaunchIcon,
    links: [
      {name: 'Quick Start Guide', description: 'Get up and running in 5 minutes'},
      {name: 'Creating Your First Agent', description: 'Step-by-step tutorial'},
      {name: 'Understanding Workflows', description: 'Multi-agent orchestration basics'},
    ]
  },
  {
    title: 'Agent Configuration',
    icon: CpuChipIcon,
    links: [
      {name: 'Agent Types Overview', description: 'Learn about different agent capabilities'},
      {name: 'Configuration Options', description: 'Detailed parameter reference'},
      {name: 'Best Practices', description: 'Optimize your agent performance'},
    ]
  },
  {
    title: 'API Reference',
    icon: CodeBracketIcon,
    links: [
      {name: 'REST API Documentation', description: 'Complete API endpoints reference'},
      {name: 'Authentication', description: 'API keys and security'},
      {name: 'Webhooks', description: 'Real-time event notifications'},
      {name: 'Rate Limits', description: 'Usage limits and best practices'},
    ]
  },
  {
    title: 'Advanced Topics',
    icon: BookOpenIcon,
    links: [
      {name: 'Custom Agent Development', description: 'Build your own agent types'},
      {name: 'Workflow Optimization', description: 'Performance tuning guide'},
      {name: 'Error Handling', description: 'Debugging and troubleshooting'},
      {name: 'Scaling Strategies', description: 'Handle large workloads efficiently'},
    ]
  },
]

export default function DocumentationPage(){
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Documentation</h1>
        <div className="text-sm text-text-secondary">Learn how to build and manage AI agents</div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card bg-gradient-to-br from-[color:#15803D]/5 to-transparent border-[color:#15803D]/20">
          <div className="text-3xl mb-2">🚀</div>
          <h3 className="font-semibold mb-2">Quick Start</h3>
          <p className="text-sm text-text-secondary mb-3">New to the platform? Start here to create your first agent in minutes.</p>
          <button className="text-sm text-[color:#15803D] font-medium">Get Started →</button>
        </div>
        
        <div className="card bg-gradient-to-br from-[color:#D97706]/5 to-transparent border-[color:#D97706]/20">
          <div className="text-3xl mb-2">📖</div>
          <h3 className="font-semibold mb-2">API Reference</h3>
          <p className="text-sm text-text-secondary mb-3">Complete documentation for REST API endpoints and SDKs.</p>
          <button className="text-sm text-[color:#D97706] font-medium">View API Docs →</button>
        </div>
        
        <div className="card bg-gradient-to-br from-[color:#DC2626]/5 to-transparent border-[color:#DC2626]/20">
          <div className="text-3xl mb-2">💡</div>
          <h3 className="font-semibold mb-2">Examples</h3>
          <p className="text-sm text-text-secondary mb-3">Browse real-world examples and use cases from our community.</p>
          <button className="text-sm text-[color:#DC2626] font-medium">View Examples →</button>
        </div>
      </div>

      <div className="mb-6">
        <input 
          className="w-full border rounded-lg px-4 py-3 text-sm" 
          placeholder="Search documentation..."
        />
      </div>

      <div className="space-y-6">
        {docSections.map((section, idx)=> (
          <div key={idx} className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[color:#15803D]/10 flex items-center justify-center">
                <section.icon className="w-6 h-6 text-[color:#15803D]" />
              </div>
              <h3 className="font-semibold text-lg">{section.title}</h3>
            </div>
            <div className="space-y-3">
              {section.links.map((link, linkIdx)=> (
                <div key={linkIdx} className="p-3 bg-[color:#FAFAF9] rounded-lg hover:bg-[color:#F5F5F4] transition cursor-pointer">
                  <div className="font-medium text-sm">{link.name}</div>
                  <div className="text-xs text-text-secondary mt-1">{link.description}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card mt-6 bg-[color:#15803D]/5 border-[color:#15803D]/20">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold mb-2">Need Help?</h3>
            <p className="text-sm text-text-secondary mb-3">Can't find what you're looking for? Our support team is here to help.</p>
            <div className="flex gap-3">
              <button className="text-sm px-4 py-2 bg-[color:#15803D] text-white rounded-md">Contact Support</button>
              <button className="text-sm px-4 py-2 border rounded-md">Join Community</button>
            </div>
          </div>
          <div className="text-5xl">💬</div>
        </div>
      </div>
    </div>
  )
}
