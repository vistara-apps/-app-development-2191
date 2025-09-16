import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    id: 'user-1',
    email: 'developer@example.com',
    subscriptionTier: 'pro'
  },
  projects: [
    {
      id: 'project-1',
      name: 'E-commerce Frontend',
      provider: 'vercel',
      repositoryUrl: 'https://github.com/user/ecommerce-frontend',
      status: 'active',
      lastDeployment: new Date('2024-01-15T10:30:00Z'),
      deploymentCount: 45,
      successRate: 96.2
    },
    {
      id: 'project-2',
      name: 'Marketing Site',
      provider: 'netlify',
      repositoryUrl: 'https://github.com/user/marketing-site',
      status: 'failed',
      lastDeployment: new Date('2024-01-15T09:15:00Z'),
      deploymentCount: 23,
      successRate: 91.3
    },
    {
      id: 'project-3',
      name: 'API Documentation',
      provider: 'cloudflare',
      repositoryUrl: 'https://github.com/user/api-docs',
      status: 'building',
      lastDeployment: new Date('2024-01-15T11:00:00Z'),
      deploymentCount: 67,
      successRate: 98.5
    }
  ],
  deployments: [
    {
      id: 'deploy-1',
      projectId: 'project-1',
      commitHash: 'abc123',
      status: 'success',
      startTime: new Date('2024-01-15T10:30:00Z'),
      endTime: new Date('2024-01-15T10:32:30Z'),
      duration: 150,
      branch: 'main',
      message: 'Fix checkout flow bug'
    },
    {
      id: 'deploy-2',
      projectId: 'project-2',
      commitHash: 'def456',
      status: 'failed',
      startTime: new Date('2024-01-15T09:15:00Z'),
      endTime: new Date('2024-01-15T09:16:45Z'),
      duration: 105,
      branch: 'feature/hero-update',
      message: 'Update hero section with new CTA',
      error: {
        type: 'BUILD_ERROR',
        message: 'Module not found: Can\'t resolve \'./missing-component\'',
        file: 'src/pages/Home.jsx',
        line: 15,
        suggestions: [
          'Check if the file path is correct',
          'Verify the component file exists',
          'Check for typos in the import statement'
        ]
      }
    },
    {
      id: 'deploy-3',
      projectId: 'project-3',
      commitHash: 'ghi789',
      status: 'building',
      startTime: new Date('2024-01-15T11:00:00Z'),
      duration: null,
      branch: 'docs/api-v2',
      message: 'Add API v2 documentation'
    }
  ],
  alerts: [
    {
      id: 'alert-1',
      type: 'deployment_failed',
      projectId: 'project-2',
      deploymentId: 'deploy-2',
      message: 'Deployment failed: Module not found error',
      timestamp: new Date('2024-01-15T09:16:45Z'),
      severity: 'high',
      read: false
    }
  ],
  integrations: [
    {
      id: 'int-1',
      type: 'vercel',
      status: 'connected',
      projectCount: 1
    },
    {
      id: 'int-2',
      type: 'netlify',
      status: 'connected',
      projectCount: 1
    },
    {
      id: 'int-3',
      type: 'slack',
      status: 'connected',
      channel: '#deployments'
    },
    {
      id: 'int-4',
      type: 'github',
      status: 'connected',
      repoCount: 3
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [...state.projects, action.payload]
      }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.id ? { ...project, ...action.payload } : project
        )
      }
    case 'ADD_DEPLOYMENT':
      return {
        ...state,
        deployments: [action.payload, ...state.deployments]
      }
    case 'UPDATE_DEPLOYMENT':
      return {
        ...state,
        deployments: state.deployments.map(deployment =>
          deployment.id === action.payload.id ? { ...deployment, ...action.payload } : deployment
        )
      }
    case 'ADD_ALERT':
      return {
        ...state,
        alerts: [action.payload, ...state.alerts]
      }
    case 'MARK_ALERT_READ':
      return {
        ...state,
        alerts: state.alerts.map(alert =>
          alert.id === action.payload ? { ...alert, read: true } : alert
        )
      }
    case 'UPDATE_INTEGRATION':
      return {
        ...state,
        integrations: state.integrations.map(integration =>
          integration.id === action.payload.id ? { ...integration, ...action.payload } : integration
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate deployment status updates
      const buildingDeployments = state.deployments.filter(d => d.status === 'building')
      if (buildingDeployments.length > 0) {
        const deployment = buildingDeployments[0]
        const outcomes = ['success', 'failed']
        const outcome = outcomes[Math.floor(Math.random() * outcomes.length)]
        
        dispatch({
          type: 'UPDATE_DEPLOYMENT',
          payload: {
            ...deployment,
            status: outcome,
            endTime: new Date(),
            duration: Math.floor(Math.random() * 300) + 60
          }
        })

        // Update project status
        const project = state.projects.find(p => p.id === deployment.projectId)
        if (project) {
          dispatch({
            type: 'UPDATE_PROJECT',
            payload: {
              ...project,
              status: outcome === 'success' ? 'active' : 'failed',
              lastDeployment: new Date()
            }
          })
        }

        // Add alert if failed
        if (outcome === 'failed') {
          dispatch({
            type: 'ADD_ALERT',
            payload: {
              id: `alert-${Date.now()}`,
              type: 'deployment_failed',
              projectId: deployment.projectId,
              deploymentId: deployment.id,
              message: 'Deployment failed with build error',
              timestamp: new Date(),
              severity: 'high',
              read: false
            }
          })
        }
      }
    }, 10000)

    return () => clearInterval(interval)
  }, [state.deployments, state.projects])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}