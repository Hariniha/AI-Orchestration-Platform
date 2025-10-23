import React, { useState } from 'react'
import Button from '../components/Button'
import Badge from '../components/Badge'

export default function SettingsPage(){
  const [tab, setTab] = useState('profile')

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <div className="text-sm text-text-secondary">Manage your account and application preferences</div>
      </div>

      <div className="border-b border-[color:#F3F2F2] mb-6">
        <div className="flex gap-6">
          {['profile', 'account', 'notifications', 'api', 'billing', 'team'].map(t=> (
            <button 
              key={t} 
              onClick={()=> setTab(t)} 
              className={`pb-3 text-sm font-medium capitalize ${tab===t? 'border-b-2 border-[color:#15803D] text-[color:#15803D]': 'text-text-secondary'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'profile' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Profile Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1">Full Name</label>
                <input className="w-full border rounded px-3 py-2" defaultValue="Harin" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">Email</label>
                <input className="w-full border rounded px-3 py-2" defaultValue="harin@example.com" />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">Role</label>
                <input className="w-full border rounded px-3 py-2" defaultValue="Admin" disabled />
              </div>
              <div className="pt-2">
                <Button>Save Changes</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'account' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">Account Settings</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Two-Factor Authentication</div>
                  <div className="text-sm text-text-secondary">Add an extra layer of security</div>
                </div>
                <Badge variant="warning">Not Enabled</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Session Timeout</div>
                  <div className="text-sm text-text-secondary">Automatically log out after inactivity</div>
                </div>
                <select className="border rounded px-3 py-2 text-sm">
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>4 hours</option>
                  <option>Never</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card border-[color:#DC2626]">
            <h3 className="font-semibold mb-4 text-[color:#DC2626]">Danger Zone</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Delete Account</div>
                  <div className="text-sm text-text-secondary">Permanently delete your account and all data</div>
                </div>
                <Button variant="secondary" className="!text-[color:#DC2626] !border-[color:#DC2626]">Delete</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <div className="card">
          <h3 className="font-semibold mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <div className="font-medium">Email Notifications</div>
                <div className="text-sm text-text-secondary">Receive updates via email</div>
              </div>
              <input type="checkbox" className="w-5 h-5" defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <div className="font-medium">Agent Completion Alerts</div>
                <div className="text-sm text-text-secondary">Get notified when agents complete tasks</div>
              </div>
              <input type="checkbox" className="w-5 h-5" defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <div className="font-medium">Error Notifications</div>
                <div className="text-sm text-text-secondary">Instant alerts for agent failures</div>
              </div>
              <input type="checkbox" className="w-5 h-5" defaultChecked />
            </div>
            <div className="flex items-center justify-between py-3 border-b">
              <div>
                <div className="font-medium">Weekly Reports</div>
                <div className="text-sm text-text-secondary">Summary of your agents' performance</div>
              </div>
              <input type="checkbox" className="w-5 h-5" />
            </div>
            <div className="pt-2">
              <Button>Save Preferences</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'api' && (
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-4">API Keys</h3>
            <div className="text-sm text-text-secondary mb-4">Manage your API keys to integrate with external services</div>
            <div className="space-y-3">
              <div className="p-3 bg-[color:#FAFAF9] rounded flex items-center justify-between">
                <div>
                  <div className="font-mono text-sm">sk_live_xxxxxxxxxxxxxxxxxx</div>
                  <div className="text-xs text-text-secondary mt-1">Created Oct 15, 2025</div>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" className="text-xs">Revoke</Button>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <Button>+ Generate New Key</Button>
            </div>
          </div>

          <div className="card">
            <h3 className="font-semibold mb-4">Webhooks</h3>
            <div className="text-sm text-text-secondary mb-4">Configure webhooks to receive real-time updates</div>
            <div className="space-y-2">
              <input className="w-full border rounded px-3 py-2" placeholder="https://your-endpoint.com/webhook" />
              <Button>Add Webhook</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'billing' && (
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Current Plan</h3>
              <Badge variant="success">Pro Plan</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Monthly Cost</span>
                <span className="font-medium">$99/month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">API Credits</span>
                <span className="font-medium">200,000 / month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Active Agents</span>
                <span className="font-medium">Unlimited</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Next Billing Date</span>
                <span className="font-medium">Nov 23, 2025</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t flex gap-2">
              <Button>Upgrade Plan</Button>
              <Button variant="secondary">View Invoice History</Button>
            </div>
          </div>
        </div>
      )}

      {tab === 'team' && (
        <div className="card">
          <h3 className="font-semibold mb-4">Team Members</h3>
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between p-3 bg-[color:#FAFAF9] rounded">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[color:#15803D]/10 flex items-center justify-center">H</div>
                <div>
                  <div className="font-medium">Harin</div>
                  <div className="text-sm text-text-secondary">harin@example.com</div>
                </div>
              </div>
              <Badge>Admin</Badge>
            </div>
          </div>
          <Button>+ Invite Team Member</Button>
        </div>
      )}
    </div>
  )
}
