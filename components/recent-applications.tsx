// app/dashboard/applications/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { AnyApplication } from '@/lib/types/applications'

// Define the API response type
type ApiResponse = {
  success: boolean
  applications?: AnyApplication[]
  count?: number
  message?: string
}



type ApplicationTypeProps = {
  type: string
}

function ApplicationType({ type }: ApplicationTypeProps) {
  const labels: Record<string, string> = {
    'passport': 'Passport Application',
    'birth-certificate': 'Birth Certificate',
    'police-clearance': 'Police Clearance',
    'theatre': 'Theatre Equipment',
    'toxicology': 'Toxicology Test'
  }
  
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">{labels[type] || type}</span>
    </div>
  )
}

export default function ApplicationsPage() {
  const router = useRouter()
  const [applications, setApplications] = useState<AnyApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch('/api/user/applications')
      const data = (await response.json()) as ApiResponse // <-- ADD TYPE ASSERTION
      
      if (data.success && data.applications) {
        setApplications(data.applications)
      } else {
        setError(data.message || 'Failed to load applications')
      }
    } catch (error) {
      setError('Failed to load applications')
    } finally {
      setLoading(false)
    }
  }

  const handleApplicationClick = (application: AnyApplication) => {
    router.push(`/dashboard/recent-applications/${application.type}/${application.id}`)
  }

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center mt-12">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-muted-foreground border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-muted-foreground/60">Loading your applications...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-red-600">
          <p className="text-xl font-semibold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      
      {applications.length === 0 ? (
        <div className="text-center py-12 bg-muted rounded-lg">
          <p className="text-muted-foreground/50 text-lg">No applications submitted</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {applications.map((app) => (
            <div
              key={`${app.type}-${app.id}`}
              onClick={() => handleApplicationClick(app)}
              className="bg-background/70 border border-primary/10 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex  gap-4 flex-1 min-w-0">
                  <ApplicationType type={app.type} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-muted-foreground/90">
                        {app.type === 'passport'}
                        {app.type === 'birth-certificate'}
                        {app.type === 'police-clearance'}
                        {app.type === 'theatre'}
                        {app.type === 'toxicology'}
                      </h3>
                      <span className="text-xs text-muted-foreground/50 bg-muted px-2 py-1 rounded">
                        #{app.applicationReference}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-muted-foreground/60">
                      <span>Submitted: {formatDate(app.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}