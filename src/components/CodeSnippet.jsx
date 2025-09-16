import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'

export function CodeSnippet({ code, language = 'bash', variant = 'block' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code:', err)
    }
  }

  if (variant === 'inline') {
    return (
      <code className="px-2 py-1 bg-gray-100 text-sm rounded font-mono text-gray-800">
        {code}
      </code>
    )
  }

  return (
    <div className="relative">
      <div className="bg-gray-900 rounded-md p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400 uppercase tracking-wide">{language}</span>
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        <pre className="text-sm text-gray-100 overflow-x-auto">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}