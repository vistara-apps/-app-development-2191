import React from 'react'
import { 
  AlertTriangle, 
  Info, 
  CheckCircle2,
  X,
  ExternalLink
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const variantConfig = {
  info: {
    icon: Info,
    className: 'bg-accent/10 border-accent/20 text-accent',
    iconClassName: 'text-accent'
  },
  warning: {
    icon: AlertTriangle,
    className: 'bg-warning/10 border-warning/20 text-warning',
    iconClassName: 'text-warning'
  },
  error: {
    icon: AlertTriangle,
    className: 'bg-danger/10 border-danger/20 text-danger',
    iconClassName: 'text-danger'
  }
}

export function AlertNotification({ alert, variant = 'error', onDismiss, onAction }) {
  const config = variantConfig[variant]
  const Icon = config.icon

  return (
    <div className={`p-4 rounded-md border ${config.className} animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <Icon className={`w-5 h-5 mt-0.5 ${config.iconClassName}`} />
          <div className="flex-1">
            <h4 className="font-medium text-gray-900">{alert.message}</h4>
            <p className="text-sm text-gray-600 mt-1">
              {formatDistanceToNow(alert.timestamp)} ago
            </p>
            {alert.projectId && (
              <button
                onClick={onAction}
                className="text-sm font-medium text-accent hover:text-accent/80 mt-2 flex items-center"
              >
                View details
                <ExternalLink className="w-3 h-3 ml-1" />
              </button>
            )}
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}