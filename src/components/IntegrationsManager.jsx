import React, { useState } from 'react'
import { 
  Settings, 
  CheckCircle2, 
  AlertCircle, 
  Plus,
  ExternalLink
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'

const integrationTypes = {
  vercel: {
    name: 'Vercel',
    description: 'Monitor Vercel deployments',
    icon: '▲',
    color: 'bg-black',
    setupUrl: 'https://vercel.com/integrations'
  },
  netlify: {
    name: 'Netlify',
    description: 'Monitor Netlify deployments',
    icon: 'N',
    color: 'bg-emerald-500',
    setupUrl: 'https://app.netlify.com/user/applications'
  },
  cloudflare: {
    name: 'Cloudflare Pages',
    description: 'Monitor Cloudflare Pages deployments',
    icon: 'CF',
    color: 'bg-orange-500',
    setupUrl: 'https://dash.cloudflare.com/profile/api-tokens'
  },
  github: {
    name: 'GitHub',
    description: 'Connect to GitHub repositories',
    icon: 'GH',
    color: 'bg-gray-800',
    setupUrl: 'https://github.com/settings/applications'
  },
  slack: {
    name: 'Slack',
    description: 'Send notifications to Slack',
    icon: 'S',
    color: 'bg-purple-600',
    setupUrl: 'https://api.slack.com/apps'
  },
  discord: {
    name: 'Discord',
    description: 'Send notifications to Discord',
    icon: 'D',
    color: 'bg-indigo-600',
    setupUrl: 'https://discord.com/developers/applications'
  }
}

export function IntegrationsManager({ variant = 'configured' }) {
  const { state, dispatch } = useApp()
  const [showAddModal, setShowAddModal] = useState(false)

  const connectedIntegrations = state.integrations.filter(i => i.status === 'connected')
  const availableIntegrations = Object.keys(integrationTypes).filter(
    type => !connectedIntegrations.some(i => i.type === type)
  )

  const handleConnect = (type) => {
    dispatch({
      type: 'UPDATE_INTEGRATION',
      payload: {
        id: `int-${Date.now()}`,
        type,
        status: 'connected',
        connectedAt: new Date()
      }
    })
    setShowAddModal(false)
  }

  const handleDisconnect = (integration) => {
    dispatch({
      type: 'UPDATE_INTEGRATION',
      payload: {
        ...integration,
        status: 'disconnected'
      }
    })
  }

  if (variant === 'pending') {
    return (
      <div className="space-y-4">
        {state.integrations
          .filter(i => i.status === 'pending')
          .map(integration => {
            const config = integrationTypes[integration.type]
            return (
              <div key={integration.id} className="card p-4 border-l-4 border-l-warning">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 ${config.color} rounded-md flex items-center justify-center text-white text-sm font-bold`}>
                      {config.icon}
                    </div>
                    <div>
                      <h4 className="font-medium">{config.name}</h4>
                      <p className="text-sm text-gray-500">Connection pending...</p>
                    </div>
                  </div>
                  <AlertCircle className="w-5 h-5 text-warning" />
                </div>
              </div>
            )
          })}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Connected Integrations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Connected Integrations</h3>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Integration</span>
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {connectedIntegrations.map(integration => {
            const config = integrationTypes[integration.type]
            return (
              <div key={integration.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`w-10 h-10 ${config.color} rounded-md flex items-center justify-center text-white font-bold`}>
                      {config.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{config.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{config.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <CheckCircle2 className="w-4 h-4 text-success" />
                          <span>Connected</span>
                        </div>
                        {integration.projectCount && (
                          <span>{integration.projectCount} projects</span>
                        )}
                        {integration.channel && (
                          <span>{integration.channel}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDisconnect(integration)}
                    className="text-sm text-gray-500 hover:text-danger"
                  >
                    Disconnect
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add Integration Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Add Integration</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid gap-4">
                {availableIntegrations.map(type => {
                  const config = integrationTypes[type]
                  return (
                    <div key={type} className="border border-gray-200 rounded-lg p-4 hover:border-accent transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${config.color} rounded-md flex items-center justify-center text-white font-bold`}>
                            {config.icon}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{config.name}</h4>
                            <p className="text-sm text-gray-600">{config.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <a
                            href={config.setupUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary text-sm flex items-center space-x-1"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Setup</span>
                          </a>
                          <button
                            onClick={() => handleConnect(type)}
                            className="btn btn-primary text-sm"
                          >
                            Connect
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}