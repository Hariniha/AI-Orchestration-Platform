import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HomeIcon, CpuChipIcon, Square2StackIcon, DocumentTextIcon, ChartBarIcon, Cog6ToothIcon, BookOpenIcon } from '@heroicons/react/24/outline'
import Logo from './Logo'

const nav = [
  {name:'Dashboard', to:'/', icon: HomeIcon},
  {name:'Agents', to:'/agents', icon: CpuChipIcon},
  {name:'Workflows', to:'/workflows', icon: Square2StackIcon},
  {name:'Activity Logs', to:'/logs', icon: DocumentTextIcon},
  {name:'Analytics', to:'/analytics', icon: ChartBarIcon},
  {name:'Settings', to:'/settings', icon: Cog6ToothIcon},
  {name:'Documentation', to:'/docs', icon: BookOpenIcon},
]

export default function Sidebar(){
  return (
    <aside className="w-60 bg-white border-r border-[color:#F3F2F2] flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <Logo size={40} />
        <div>
          <div className="text-sm font-bold">MultiAgent</div>
          <div className="text-xs text-text-secondary">Orchestration</div>
        </div>
      </div>
      <nav className="flex-1 px-2 py-4">
        {nav.map((n)=> (
          <NavLink key={n.name} to={n.to} className={({isActive})=> `flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-bg-cream ${isActive? 'bg-[color:#F1F5F9] font-medium':''}`}>
            <n.icon className="w-5 h-5 text-[color:#57534E]" />
            <span>{n.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t">
        <div className="text-xs text-text-secondary">Pro Plan</div>
        <div className="w-full bg-[color:#F3F2F2] rounded-full h-2 mt-2 overflow-hidden">
          <div className="h-2 bg-[color:#15803D] w-3/5"></div>
        </div>
      </div>
    </aside>
  )
}
