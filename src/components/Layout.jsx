import React from 'react'
import Sidebar from './Sidebar'
import TopNav from './TopNav'

export default function Layout({children}){
  return (
    <div className="min-h-screen flex bg-bg-cream">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="p-6 max-w-content mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  )
}
