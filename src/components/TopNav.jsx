import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BellIcon, MagnifyingGlassIcon, ArrowRightOnRectangleIcon, UserCircleIcon } from '@heroicons/react/24/outline'
import { useAuth } from '../contexts/AuthContext'

export default function TopNav(){
  const [showDropdown, setShowDropdown] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-transparent border-b border-[color:#F3F2F2]">
      <div className="max-w-content mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-sm text-text-secondary"></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input className="pl-9 pr-3 py-2 rounded-md border border-[color:#EDEBE9] text-sm bg-white" placeholder="Search..." />
            <MagnifyingGlassIcon className="w-4 h-4 absolute left-2 top-2.5 text-text-secondary" />
          </div>
          <button className="relative p-2 rounded-md hover:bg-bg-cream">
            <BellIcon className="w-5 h-5 text-text-secondary" />
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-medium leading-none text-white bg-[color:#DC2626] rounded-full">3</span>
          </button>
          <div className="relative">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-9 h-9 rounded-full bg-[color:#15803D] flex items-center justify-center text-sm text-white font-medium hover:opacity-90"
            >
              {user?.avatar || 'U'}
            </button>
            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-warm border border-[color:#F3F2F2] py-1 z-50">
                <div className="px-4 py-2 border-b border-[color:#F3F2F2]">
                  <div className="text-sm font-medium">{user?.name}</div>
                  <div className="text-xs text-text-secondary">{user?.email}</div>
                </div>
                <button 
                  onClick={() => { setShowDropdown(false); navigate('/settings'); }}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-bg-cream flex items-center gap-2"
                >
                  <UserCircleIcon className="w-4 h-4" />
                  Profile Settings
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm hover:bg-bg-cream flex items-center gap-2 text-[color:#DC2626]"
                >
                  <ArrowRightOnRectangleIcon className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
