import React, { useState } from 'react'
import { CheckCircle2, Copy, ExternalLink, PlayCircle } from 'lucide-react'
import { CodeSnippet } from './CodeSnippet'

export function SuggestedFix({ fix, variant = 'actionable' }) {
  const [applied, setApplied] = useState(false)

  const handleApply = () => {
    setApplied(true)
    // Simulate applying the fix
    setTimeout(() => setApplied(false), 3000)
  }

  if (variant === 'informational') {
    return (
      <div className="p-4 bg-accent/5 border border-accent/10 rounded-md">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-6 h-6 bg-accent/10 text-accent rounded-full flex items-center justify-center text-sm font-medium">
            i
          </div>
          <div>
            <h4 className="font-medium text-gray-900">{fix.title}</h4>
            <p className="text-sm text-gray-600 mt-1">{fix.description}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 mb-2">{fix.title}</h4>
          <p className="text-sm text-gray-600 mb-4">{fix.description}</p>
          
          {fix.code && (
            <div className="mb-4">
              <CodeSnippet code={fix.code} language={fix.language || 'bash'} />
            </div>
          )}
          
          {fix.steps && (
            <div className="space-y-2 mb-4">
              <h5 className="text-sm font-medium text-gray-800">Steps:</h5>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                {fix.steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
        
        <div className="flex flex-col space-y-2 ml-4">
          {fix.autoApplicable && (
            <button
              onClick={handleApply}
              disabled={applied}
              className={`btn ${applied ? 'btn-secondary' : 'btn-primary'} text-sm flex items-center space-x-2`}
            >
              {applied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Applied</span>
                </>
              ) : (
                <>
                  <PlayCircle className="w-4 h-4" />
                  <span>Auto-fix</span>
                </>
              )}
            </button>
          )}
          
          {fix.docsUrl && (
            <a
              href={fix.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary text-sm flex items-center space-x-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Docs</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}