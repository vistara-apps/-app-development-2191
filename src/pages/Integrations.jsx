import React from 'react'
import { Settings, Zap, Shield } from 'lucide-react'
import { IntegrationsManager } from '../components/IntegrationsManager'
import { useApp } from '../contexts/AppContext'

export function Integrations() {
  const { state } = useApp()
  
  const connectedCount = state.integrations.filter(i => i.status === 'connected').length
  const pendingCount = state.integrations.filter(i => i.status === 'pending').length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Integrations</h1>
        <p className="text-gray-600 mt-2">
          Connect your deployment platforms and notification channels.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Connected</p>
              <p className="text-2xl font-bold text-gray-900">{connectedCount}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <Settings className="w-6 h-6 text-warning" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Security</p>
              <p className="text-2xl font-bold text-gray-900">Active</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      {/* Pending Integrations */}
      {pendingCount > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Pending Setup</h2>
          <IntegrationsManager variant="pending" />
        </div>
      )}

      {/* Main Integrations Manager */}
      <IntegrationsManager />

      {/* Security Notice */}
      <div className="card border-l-4 border-l-accent">
        <div className="flex items-start space-x-3">
          <Shield className="w-6 h-6 text-accent mt-1" />
          <div>
            <h3 className="font-medium text-gray-900">Security & Privacy</h3>
            <p className="text-sm text-gray-600 mt-1">
              All integration credentials are encrypted and stored securely. We only access the minimum permissions required for monitoring deployments.
            </p>
            <div className="mt-3 space-y-1 text-sm text-gray-600">
              <p>• OAuth tokens are refreshed automatically</p>
              <p>• API access is read-only where possible</p>
              <p>• No source code or sensitive data is accessed</p>
              <p>• Credentials can be revoked at any time</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}