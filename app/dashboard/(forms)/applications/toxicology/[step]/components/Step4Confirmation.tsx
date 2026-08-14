// app/(forms)/passport/[step]/components/Step5Confirmation.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToxicologyStore } from '@/lib/stores/toxicologyStore'

export function Step4Confirmation() {
  const router = useRouter()
  const { resetForm, submissionId } = useToxicologyStore()

  useEffect(() => {
    // If no submission ID, redirect to start
    if (!submissionId) {
      router.push('/dashboard/applications/toxicology/1')
    }
  }, [submissionId, router])

  const handleNewApplication = () => {
    resetForm()
    router.push('/dashboard/applications/toxicology/1')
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
        Your toxicology application has been received.
      </p>
      
      <div className="bg-card/90 rounded-lg p-4 mb-6 max-w-md mx-auto">
        <p className="text-sm text-card-foreground/50">Application Reference Number</p>
        <p className="text-lg font-mono font-bold text-card-foreground/90">{submissionId}</p>
      </div>
      
      <div className="space-y-4 text-left max-w-md mx-auto mb-8">
        <h3 className="font-medium text-card-foreground/90">What's Next?</h3>
        <ul className="prose space-y-2 text-sm text-card-foreground/60">
          <li>• Physically submit the samples for testing</li>
          <li>• What to carry:
            <ul>
              <li>1. Original National Identification card / Passport. </li>
              <li>2. Physical samples that you require to be tested. Kindly note some tests require samples to be taken on site e.g. Urine </li>
            </ul>
          </li>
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