import React, { useState } from 'react'
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  CheckCircle2,
  BarChart3,
  Activity
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { ProjectCard } from '../components/ProjectCard'
import { DeploymentListItem } from '../components/DeploymentListItem'
import { AlertNotification } from '../components/AlertNotification'
import { formatDistanceToNow } from 'date-fns'

export function Dashboard() {
  const { state, dispatch } = useApp()
  const [selectedDeployment, setSelectedDeployment] = useState(null)

  const recentDeployments = state.deployments.slice(0, 5)
  const unreadAlerts = state.alerts.filter(alert => !alert.read)
  const activeProjects = state.projects.filter(p => p.status === 'active').length
  const failedProjects = state.projects.filter(p => p.status === 'failed').length
  const buildingProjects = state.projects.filter(p => p.status === 'building').length

  const totalDeployments = state.deployments.length
  const successfulDeployments = state.deployments.filter(d => d.status === 'success').length
  const successRate = totalDeployments > 0 ? (successfulDeployments / totalDeployments * 100).toFixed(1) : 0

  const handleDismissAlert = (alertId) => {
    dispatch({ type: 'MARK_ALERT_READ', payload: alertId })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Monitor your deployments and track performance across all projects.
        </p>
      </div>

      {/* Alerts */}
      {unreadAlerts.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Active Alerts</h2>
          {unreadAlerts.map(alert => (
            <AlertNotification
              key={alert.id}
              alert={alert}
              variant={alert.severity === 'high' ? 'error' : 'warning'}
              onDismiss={() => handleDismissAlert(alert.id)}
            />
          ))}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Projects</p>
              <p className="text-2xl font-bold text-gray-900">{activeProjects}</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Failed Projects</p>
              <p className="text-2xl font-bold text-gray-900">{failedProjects}</p>
            </div>
            <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Building</p>
              <p className="text-2xl font-bold text-gray-900">{buildingProjects}</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">{successRate}%</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>
      </div>

      {/* Current Building Deployments */}
      {buildingProjects > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-accent" />
            Currently Building
          </h2>
          <div className="space-y-3">
            {state.deployments
              .filter(d => d.status === 'building')
              .map(deployment => (
                <DeploymentListItem
                  key={deployment.id}
                  deployment={deployment}
                  variant="inProgress"
                />
              ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
            <a href="/projects" className="text-sm text-accent hover:text-accent/80">
              View all →
            </a>
          </div>
          <div className="space-y-4">
            {state.projects.slice(0, 3).map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="collapsed"
              />
            ))}
          </div>
        </div>

        {/* Recent Deployments */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Deployments</h2>
            <a href="/deployments" className="text-sm text-accent hover:text-accent/80">
              View all →
            </a>
          </div>
          <div className="space-y-3">
            {recentDeployments.map(deployment => (
              <DeploymentListItem
                key={deployment.id}
                deployment={deployment}
                onClick={() => setSelectedDeployment(deployment)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Activity Overview */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Activity Overview</h2>
          <BarChart3 className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{totalDeployments}</p>
            <p className="text-sm text-gray-600">Total Deployments</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">{successfulDeployments}</p>
            <p className="text-sm text-gray-600">Successful</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-danger">{totalDeployments - successfulDeployments}</p>
            <p className="text-sm text-gray-600">Failed</p>
          </div>
        </div>
      </div>
    </div>
  )
}