import React, { useState } from 'react'
import { Search, Filter, Calendar, ExternalLink } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { DeploymentListItem } from '../components/DeploymentListItem'
import { ProblemSummary } from '../components/ProblemSummary'
import { format } from 'date-fns'

export function Deployments() {
  const { state } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [projectFilter, setProjectFilter] = useState('all')
  const [selectedDeployment, setSelectedDeployment] = useState(null)

  const filteredDeployments = state.deployments.filter(deployment => {
    const project = state.projects.find(p => p.id === deployment.projectId)
    const matchesSearch = project?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deployment.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || deployment.status === statusFilter
    const matchesProject = projectFilter === 'all' || deployment.projectId === projectFilter
    return matchesSearch && matchesStatus && matchesProject
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Deployments</h1>
        <p className="text-gray-600 mt-2">
          View and analyze deployment history across all projects.
        </p>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search deployments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Project Filter */}
          <select
            value={projectFilter}
            onChange={(e) => setProjectFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            <option value="all">All Projects</option>
            {state.projects.map(project => (
              <option key={project.id} value={project.id}>{project.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
            <option value="building">Building</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deployments List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Deployment History ({filteredDeployments.length})
            </h2>
          </div>

          <div className="space-y-3">
            {filteredDeployments.map(deployment => (
              <DeploymentListItem
                key={deployment.id}
                deployment={deployment}
                onClick={() => setSelectedDeployment(deployment)}
              />
            ))}
          </div>

          {filteredDeployments.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Calendar className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No deployments found</h3>
              <p className="text-gray-600">
                Try adjusting your filters or search terms.
              </p>
            </div>
          )}
        </div>

        {/* Deployment Details */}
        <div className="space-y-6">
          {selectedDeployment ? (
            <>
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Deployment Details</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`status-badge ${
                      selectedDeployment.status === 'success' ? 'status-success' :
                      selectedDeployment.status === 'failed' ? 'status-danger' : 'status-pending'
                    }`}>
                      {selectedDeployment.status}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Branch:</span>
                    <span className="font-mono">{selectedDeployment.branch}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commit:</span>
                    <span className="font-mono">{selectedDeployment.commitHash.slice(0, 7)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Started:</span>
                    <span>{format(selectedDeployment.startTime, 'MMM d, h:mm a')}</span>
                  </div>
                  
                  {selectedDeployment.endTime && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span>{selectedDeployment.duration}s</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-700">{selectedDeployment.message}</p>
                </div>
              </div>

              {selectedDeployment.error && (
                <ProblemSummary deployment={selectedDeployment} />
              )}
            </>
          ) : (
            <div className="card">
              <div className="text-center py-8">
                <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Deployment</h3>
                <p className="text-gray-600">
                  Click on a deployment from the list to view detailed information and error analysis.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}