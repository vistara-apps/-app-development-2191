import React from 'react'
import { 
  ExternalLink, 
  GitCommit, 
  Clock, 
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ChevronRight
} from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import { useApp } from '../contexts/AppContext'

const statusConfig = {
  success: {
    icon: CheckCircle2,
    className: 'status-success',
    label: 'Success'
  },
  failed: {
    icon: AlertTriangle,
    className: 'status-danger',
    label: 'Failed'
  },
  building: {
    icon: Loader2,
    className: 'status-pending',
    label: 'Building'
  }
}

export function DeploymentListItem({ deployment, variant = 'default', onClick }) {
  const { state } = useApp()
  const project = state.projects.find(p => p.id === deployment.projectId)
  const status = statusConfig[deployment.status]
  const StatusIcon = status.icon

  const formatDuration = (seconds) => {
    if (!seconds) return 'In progress...'
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return minutes > 0 ? `${minutes}m ${secs}s` : `${secs}s`
  }

  if (variant === 'inProgress') {
    return (
      <div className="card p-4 border-l-4 border-l-accent">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Loader2 className="w-4 h-4 animate-spin text-accent" />
            <div>
              <p className="font-medium">{project?.name}</p>
              <p className="text-sm text-gray-500">{deployment.message}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">Building...</p>
            <p className="text-xs text-gray-500">
              Started {formatDistanceToNow(deployment.startTime)} ago
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="card p-4 hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className={`status-badge ${status.className} flex items-center gap-1`}>
            <StatusIcon className={`w-3 h-3 ${deployment.status === 'building' ? 'animate-spin' : ''}`} />
            {status.label}
          </span>

          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h4 className="font-medium text-gray-900">{project?.name}</h4>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600">{deployment.branch}</span>
            </div>
            
            <div className="flex items-center space-x-4 mt-1">
              <div className="flex items-center text-sm text-gray-500">
                <GitCommit className="w-3 h-3 mr-1" />
                {deployment.commitHash.slice(0, 7)}
              </div>
              <p className="text-sm text-gray-600 truncate max-w-xs">
                {deployment.message}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="w-3 h-3 mr-1" />
            {formatDuration(deployment.duration)}
          </div>
          <div>
            {formatDistanceToNow(deployment.startTime)} ago
          </div>
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>

      {deployment.error && (
        <div className="mt-3 p-3 bg-danger/5 border border-danger/10 rounded-md">
          <p className="text-sm text-danger font-medium">{deployment.error.type}</p>
          <p className="text-sm text-gray-600 mt-1">{deployment.error.message}</p>
          {deployment.error.file && (
            <p className="text-xs text-gray-500 mt-1">
              {deployment.error.file}:{deployment.error.line}
            </p>
          )}
        </div>
      )}
    </div>
  )
}