// app/(forms)/passport/[step]/components/Step5Confirmation.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePoliceClearanceStore } from '@/lib/stores/policeClearStore'

export function Step3Confirmation() {
  const router = useRouter()
  const { resetForm, submissionId } = usePoliceClearanceStore()

  useEffect(() => {
    // If no submission ID, redirect to start
    if (!submissionId) {
      router.push('/dashboard/applications/police-clearance/1')
    }
  }, [submissionId, router])

  const handleNewApplication = () => {
    resetForm()
    router.push('/dashboard/applications/police-clearance/1')
  }

  return (
    <div className="text-center py-12">
      <div className="flex justify-center mb-6">
        <div className="rounded-full bg-green-100 p-4">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-card-foreground/90 mb-2">
        Application Submitted Successfully!
      </h2>
      
      <p className="text-card-foreground/60 mb-4">
        Your police clearance certificate application has been received.
      </p>
      
      <div className="bg-card/90 rounded-lg p-4 mb-6 max-w-md mx-auto">
        <p className="text-sm text-card-foreground/50">Application Reference Number</p>
        <p className="text-lg font-mono font-bold text-card-foreground/90">{submissionId}</p>
      </div>
      
      <div className="space-y-4 text-left max-w-md mx-auto mb-8">
        <h3 className="font-medium text-card-foreground/90">What's Next?</h3>
        <ul className="prose space-y-2 text-sm text-card-foreground/60">
          <li>• Applicants MUST appear in person for finger print processing</li>
          <li>• Documents to present in person:
            <ul>
              <li>1. ONE(1) copy of the C24 printed on Both sides of a C24. </li>
              <li>2. Original ID card and its Photocopy </li>
            </ul>
          </li>
          <li>• Submit your documents as well as your Application Reference Number in person to  the DIRECTORATE OF CRIMINAL INVESTIGATIONS DEPARTMENT HEADQUARTERS</li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          onClick={handleNewApplication}
          variant="outline"
        >
          Start New Application
        </Button>
        <Button
          onClick={() => router.push('/dashboard')}
        >
          Return to Home
        </Button>
      </div>
    </div>
  )
}