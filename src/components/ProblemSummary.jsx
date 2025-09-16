import React from 'react'
import { AlertTriangle, FileText, MapPin, Lightbulb } from 'lucide-react'
import { CodeSnippet } from './CodeSnippet'

export function ProblemSummary({ deployment, variant = 'detailed' }) {
  if (!deployment.error) return null

  const { error } = deployment

  if (variant === 'quick') {
    return (
      <div className="p-4 bg-danger/5 border border-danger/10 rounded-md">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-danger mt-0.5" />
          <div>
            <h4 className="font-medium text-gray-900">{error.type}</h4>
            <p className="text-sm text-gray-600 mt-1">{error.message}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Error Overview */}
      <div className="card border-l-4 border-l-danger">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-danger mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">Deployment Failed</h3>
            <p className="text-gray-600 mt-1">{error.type}</p>
          </div>
        </div>
      </div>

      {/* Error Details */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <FileText className="w-5 h-5 text-gray-500" />
          <h4 className="font-medium text-gray-900">Error Details</h4>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Message</label>
            <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-md font-mono">
              {error.message}
            </p>
          </div>

          {error.file && (
            <div>
              <label className="text-sm font-medium text-gray-700">Location</label>
              <div className="mt-1 flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{error.file}</span>
                {error.line && (
                  <>
                    <span>:</span>
                    <span className="font-medium">{error.line}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Suggested Fixes */}
      {error.suggestions && error.suggestions.length > 0 && (
        <div className="card">
          <div className="flex items-center space-x-2 mb-4">
            <Lightbulb className="w-5 h-5 text-warning" />
            <h4 className="font-medium text-gray-900">Suggested Fixes</h4>
          </div>
          
          <div className="space-y-3">
            {error.suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="flex-shrink-0 w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </span>
                <p className="text-sm text-gray-700">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Common Solutions */}
      <div className="card">
        <h4 className="font-medium text-gray-900 mb-4">Common Solutions</h4>
        
        <div className="space-y-4">
          <div>
            <h5 className="text-sm font-medium text-gray-800 mb-2">Check file import</h5>
            <CodeSnippet 
              language="javascript"
              code={`// Verify the import path is correct
import Component from './missing-component'

// Check if file exists and path is relative to current file
// Ensure file extension matches (.jsx, .js, .tsx, .ts)`}
            />
          </div>

          <div>
            <h5 className="text-sm font-medium text-gray-800 mb-2">Install missing dependency</h5>
            <CodeSnippet 
              language="bash"
              code="npm install missing-package
# or
yarn add missing-package"
            />
          </div>
        </div>
      </div>
    </div>
  )
}