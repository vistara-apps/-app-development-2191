import React, { useState } from 'react'
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Calendar,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { format, subDays, isAfter } from 'date-fns'

export function Insights() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('7d')

  // Calculate date range
  const getDateRange = () => {
    const now = new Date()
    switch (timeRange) {
      case '24h': return subDays(now, 1)
      case '7d': return subDays(now, 7)
      case '30d': return subDays(now, 30)
      default: return subDays(now, 7)
    }
  }

  const startDate = getDateRange()
  const deploymentsInRange = state.deployments.filter(d => 
    isAfter(d.startTime, startDate)
  )

  // Calculate metrics
  const totalDeployments = deploymentsInRange.length
  const successfulDeployments = deploymentsInRange.filter(d => d.status === 'success').length
  const failedDeployments = deploymentsInRange.filter(d => d.status === 'failed').length
  const successRate = totalDeployments > 0 ? (successfulDeployments / totalDeployments * 100).toFixed(1) : 0

  // Average deployment duration
  const completedDeployments = deploymentsInRange.filter(d => d.duration)
  const avgDuration = completedDeployments.length > 0 
    ? Math.round(completedDeployments.reduce((sum, d) => sum + d.duration, 0) / completedDeployments.length)
    : 0

  // Deployment frequency
  const daysInRange = timeRange === '24h' ? 1 : timeRange === '7d' ? 7 : 30
  const deploymentsPerDay = (totalDeployments / daysInRange).toFixed(1)

  // Error analysis
  const errorTypes = {}
  deploymentsInRange
    .filter(d => d.error)
    .forEach(d => {
      const type = d.error.type
      errorTypes[type] = (errorTypes[type] || 0) + 1
    })

  // Project performance
  const projectStats = state.projects.map(project => {
    const projectDeployments = deploymentsInRange.filter(d => d.projectId === project.id)
    const successful = projectDeployments.filter(d => d.status === 'success').length
    const total = projectDeployments.length
    return {
      ...project,
      deployments: total,
      successRate: total > 0 ? (successful / total * 100).toFixed(1) : 0,
      avgDuration: projectDeployments.filter(d => d.duration).length > 0
        ? Math.round(projectDeployments.filter(d => d.duration).reduce((sum, d) => sum + d.duration, 0) / projectDeployments.filter(d => d.duration).length)
        : 0
    }
  }).sort((a, b) => b.deployments - a.deployments)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Insights</h1>
          <p className="text-gray-600 mt-2">
            Analyze deployment patterns and identify improvement opportunities.
          </p>
        </div>

        {/* Time Range Selector */}
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        >
          <option value="24h">Last 24 hours</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Deployments</p>
              <p className="text-2xl font-bold text-gray-900">{totalDeployments}</p>
              <p className="text-xs text-gray-500 mt-1">{deploymentsPerDay} per day</p>
            </div>
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Success Rate</p>
              <p className="text-2xl font-bold text-gray-900">{successRate}%</p>
              <p className="text-xs text-gray-500 mt-1">{successfulDeployments}/{totalDeployments} successful</p>
            </div>
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Duration</p>
              <p className="text-2xl font-bold text-gray-900">{avgDuration}s</p>
              <p className="text-xs text-gray-500 mt-1">per deployment</p>
            </div>
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-warning" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Failed Deployments</p>
              <p className="text-2xl font-bold text-gray-900">{failedDeployments}</p>
              <p className="text-xs text-gray-500 mt-1">need attention</p>
            </div>
            <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Error Analysis */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Common Error Types</h2>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>

          {Object.keys(errorTypes).length > 0 ? (
            <div className="space-y-4">
              {Object.entries(errorTypes)
                .sort(([,a], [,b]) => b - a)
                .map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-danger rounded-full" />
                      <span className="text-sm font-medium text-gray-900">{type}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">{count} occurrences</span>
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-2 bg-danger rounded-full"
                          style={{ width: `${(count / failedDeployments) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No errors in selected time range</p>
            </div>
          )}
        </div>

        {/* Project Performance */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Project Performance</h2>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-4">
            {projectStats.slice(0, 5).map(project => (
              <div key={project.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-gray-900">{project.name}</p>
                  <p className="text-sm text-gray-600">{project.deployments} deployments</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{project.successRate}% success</p>
                  <p className="text-xs text-gray-500">{project.avgDuration}s avg</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Recommendations</h2>
        
        <div className="space-y-4">
          {parseFloat(successRate) < 90 && (
            <div className="p-4 bg-warning/5 border border-warning/10 rounded-md">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Improve Success Rate</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Your success rate is below 90%. Consider reviewing common error patterns and implementing more thorough testing.
                  </p>
                </div>
              </div>
            </div>
          )}

          {avgDuration > 300 && (
            <div className="p-4 bg-accent/5 border border-accent/10 rounded-md">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Optimize Build Times</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Average deployment time is over 5 minutes. Consider optimizing your build process or using build caching.
                  </p>
                </div>
              </div>
            </div>
          )}

          {Object.keys(errorTypes).length === 0 && parseFloat(successRate) >= 95 && (
            <div className="p-4 bg-success/5 border border-success/10 rounded-md">
              <div className="flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-success mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">Excellent Performance</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Your deployments are performing well with high success rates and minimal errors. Keep up the good work!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}