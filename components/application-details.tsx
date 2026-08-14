/// app/dashboard/applications/[type]/[id]/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AnyApplication } from '@/lib/types/applications'

type ApiResponse = {
  success: boolean
  application?: AnyApplication
  message?: string
}


function DetailRow({ label, value, isReactNode }: { label: string; value: any; isReactNode?: boolean }) {
  if (value === null || value === undefined || value === '') return null
  
  return (
    <div className="py-3 border-b border-muted last:border-0">
      <dt className="text-sm font-medium text-muted-foreground/70">{label}</dt>
      <dd className="mt-1 text-sm text-muted-foreground">
        {isReactNode ? (
          value
        ) : typeof value === 'object' ? (
          <pre className="bg-muted/50 p-3 rounded text-sm overflow-x-auto">
            {JSON.stringify(value, null, 2)}
          </pre>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

function ApplicationDetails({ application }: { application: AnyApplication }) {
  const details: { label: string; value: any; isReactNode?: boolean }[] = []

  // Common fields - Status is handled separately as a React node
  details.push(
    { label: 'Application Reference', value: application.applicationReference },
    { label: 'Submitted', value: new Date(application.createdAt).toLocaleString() },
    { label: 'Last Updated', value: new Date(application.updatedAt).toLocaleString() }
  )

  // Type-specific fields
  switch (application.type) {
    case 'passport':
      details.push(
        { label: 'First Name', value: application.firstName },
        { label: 'Middle Name', value: application.middleName },
        { label: 'Last Name', value: application.lastName },
        { label: 'Gender', value: application.gender },
        { label: 'Date of Birth', value: application.dateOfBirth },
        { label: 'ID Number', value: application.idNumber },
        { label: 'Place of Birth', value: application.placeOfBirth },
        { label: 'Email', value: application.email },
        { label: 'Phone', value: application.phone },
        { label: 'Address', value: application.address },
        { label: 'Mailing Address Same', value: application.mailingAddressSame ? 'Yes' : 'No' },
        { label: 'Mailing Address', value: application.mailingAddress },
        { label: 'Passport Type', value: application.passportType },
        { label: 'Has Previous Passport', value: application.hasPreviousPassport ? 'Yes' : 'No' },
        { label: 'Previous Passport Number', value: application.previousPassportNumber },
        { label: 'Travel Plans', value: application.travelPlans },
        { label: 'Emergency Contact', value: application.emergencyContact }
      )
      break

    case 'birth-certificate':
      details.push(
        { label: 'Child First Name', value: application.childFirstName },
        { label: 'Child Middle Name', value: application.childMiddleName },
        { label: 'Child Last Name', value: application.childLastName },
        { label: 'Child Gender', value: application.childGender },
        { label: 'Notification Number', value: application.notificationNumber },
        { label: 'Child Date of Birth', value: application.childDateOfBirth },
        { label: 'Child Place of Birth', value: application.childPlaceOfBirth },
        { label: 'Parent First Name', value: application.parentFirstName },
        { label: 'Parent Middle Name', value: application.parentMiddleName },
        { label: 'Parent Last Name', value: application.parentLastName },
        { label: 'Parent Gender', value: application.parentGender },
        { label: 'Parent Phone', value: application.parentPhone },
        { label: 'Parent Date of Birth', value: application.parentDateOfBirth },
        { label: 'Parent ID Number', value: application.parentIdNumber },
        { label: 'Parent Address', value: application.parentAddress }
      )
      break

    case 'police-clearance':
      details.push(
        { label: 'First Name', value: application.firstName },
        { label: 'Middle Name', value: application.middleName },
        { label: 'Last Name', value: application.lastName },
        { label: 'Gender', value: application.gender },
        { label: 'Phone', value: application.phone },
        { label: 'Date of Birth', value: application.dateOfBirth },
        { label: 'ID Number', value: application.idNumber },
        { label: 'Address', value: application.address }
      )
      break

    case 'theatre':
      details.push(
        { label: 'First Name', value: application.firstName },
        { label: 'Middle Name', value: application.middleName },
        { label: 'Last Name', value: application.lastName },
        { label: 'ID Number', value: application.idNumber },
        { label: 'Phone', value: application.phone },
        { label: 'Address', value: application.address },
        { label: 'Equipment Type', value: application.equipmentType },
        { label: 'Start Date', value: application.startDate },
        { label: 'End Date', value: application.endDate }
      )
      break

    case 'toxicology':
      details.push(
        { label: 'First Name', value: application.firstName },
        { label: 'Middle Name', value: application.middleName },
        { label: 'Last Name', value: application.lastName },
        { label: 'ID Number', value: application.idNumber },
        { label: 'Phone', value: application.phone },
        { label: 'Address', value: application.address },
        { label: 'Sample Type', value: application.sampleType },
        { label: 'Test Type', value: application.testType }
      )
      break
  }

  return (
    <dl className="divide-y divide-muted">
      {details.map((detail, index) => (
        <DetailRow 
          key={index} 
          label={detail.label} 
          value={detail.value}
          isReactNode={detail.isReactNode}
        />
      ))}
    </dl>
  )
}



export default function ApplicationDetailPage() {
  const params = useParams()
  const [application, setApplication] = useState<AnyApplication | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchApplication()
  }, [])

  const fetchApplication = async () => {
    try {
      const response = await fetch(`/api/user/applications/${params.type}/${params.id}`)
      const data = (await response.json()) as ApiResponse // <-- USE TYPE ASSERTION
      
      if (data.success && data.application) {
        setApplication(data.application)
      } else {
        setError(data.message || 'Failed to load application')
      }
    } catch (error) {
      setError('Failed to load application details')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-muted-foreground/60">Loading application details...</p>
        </div>
      </div>
    )
  }

  if (error || !application) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 text-xl font-semibold">Error</p>
          <p className="text-text-muted-foreground/60">{error || 'Application not found'}</p>
        </div>
      </div>
    )
  }

  const typeLabels: Record<string, string> = {
    'passport': 'Passport Application',
    'birth-certificate': 'Birth Certificate Application',
    'police-clearance': 'Police Clearance Application',
    'theatre': 'Theatre Equipment Rental',
    'toxicology': 'Toxicology Test Application'
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      

      <div className="bg-card rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-8 border-b border-muted bg-background/50">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-muted-foreground/90">
                {typeLabels[application.type] || 'Application'}
              </h1>
              <p className="text-sm text-muted-foreground/60 mt-1">
                Reference: #{application.applicationReference}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-8">
          <ApplicationDetails application={application} />
        </div>

        <div className="px-6 py-4 bg-card/50 border-t border-muted/20 flex justify-end">
        </div>
      </div>
    </div>
  )
}