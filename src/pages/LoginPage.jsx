import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Logo from '../components/Logo'

export default function LoginPage(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password) {
      login(email, password)
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[color:#F5F5F4] to-[color:#FAFAF9] p-6">
      <div className="w-full max-w-md bg-white rounded-lg shadow-warm p-8">
        <div className="mb-6 text-center flex flex-col items-center">
          <Logo size={48} />
          <div className="text-2xl font-bold mt-3">MultiAgent</div>
          <div className="text-sm text-text-secondary mt-1">AI Agent Orchestration Platform</div>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm text-text-secondary">Email</label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border border-[color:#EDEBE9] rounded px-3 py-2" 
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-text-secondary">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-[color:#EDEBE9] rounded px-3 py-2" 
              placeholder="Enter password"
              required
            />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2"><input type="checkbox"/> Remember me</label>
            <a className="text-sm text-text-secondary cursor-pointer hover:text-text-primary">Forgot password?</a>
          </div>
          <div>
            <Button type="submit" className="w-full">Sign In</Button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-[color:#F3F2F2]"></div>
            <div className="text-sm text-text-secondary">or</div>
            <div className="flex-1 h-px bg-[color:#F3F2F2]"></div>
          </div>
          <div>
            <Button variant="secondary" type="button" className="w-full">Sign up for free</Button>
          </div>
        </form>
        <div className="mt-6 text-xs text-text-secondary text-center">
          <span className="text-[color:#D97706] bg-[color:#D97706]/10 px-2 py-1 rounded text-xs">
            💡 Mock Login: Use any email and password
          </span>
        </div>
        <div className="mt-3 text-xs text-text-secondary text-center">
          <a className="mx-2 cursor-pointer hover:text-text-primary">Privacy Policy</a>
          <a className="mx-2 cursor-pointer hover:text-text-primary">Terms</a>
          <a className="mx-2 cursor-pointer hover:text-text-primary">Docs</a>
        </div>
      </div>
    </div>
  )
}
