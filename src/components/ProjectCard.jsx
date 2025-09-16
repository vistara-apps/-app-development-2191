import React from 'react'
import { Link } from 'react-router-dom'
import { 
  ExternalLink, 
  GitBranch, 
  Clock, 
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Loader2
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const statusConfig = {
  active: {
    icon: CheckCircle2,
    className: 'status-success',
    label: 'Active'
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

const providerConfig = {
  vercel: { name: 'Vercel', color: 'bg-black' },
  netlify: { name: 'Netlify', color: 'bg-emerald-500' },
  cloudflare: { name: 'Cloudflare', color: 'bg-orange-500' }
}

export function ProjectCard({ project, variant = 'default' }) {
  const status = statusConfig[project.status]
  const StatusIcon = status.icon
  const provider = providerConfig[project.provider]

  if (variant === 'collapsed') {
    return (
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${provider.color}`} />
            <span className="font-medium text-sm">{project.name}</span>
          </div>
          <span className={`status-badge ${status.className}`}>
            {status.label}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${provider.color}`} />
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
            <p className="text-sm text-gray-500">{provider.name}</p>
          </div>
        </div>
        <span className={`status-badge ${status.className} flex items-center gap-1`}>
          <StatusIcon className={`w-3 h-3 ${project.status === 'building' ? 'animate-spin' : ''}`} />
          {status.label}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <GitBranch className="w-4 h-4 mr-2" />
          <a 
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent flex items-center"
          >
            Repository
            <ExternalLink className="w-3 h-3 ml-1" />
          </a>
        </div>

        <div className="flex items-center text-sm text-gray-600">
          <Clock className="w-4 h-4 mr-2" />
          Last deployment {formatDistanceToNow(project.lastDeployment)} ago
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center text-sm">
            <TrendingUp className="w-4 h-4 mr-2 text-success" />
            <span className="font-medium">{project.successRate}%</span>
            <span className="text-gray-500 ml-1">success rate</span>
          </div>
          <div className="text-sm text-gray-500">
            {project.deploymentCount} deployments
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <Link
          to={`/deployments?project=${project.id}`}
          className="text-sm text-accent hover:text-accent/80 font-medium"
        >
          View deployment history →
        </Link>
      </div>
    </div>
  )
}