// app/(forms)/passport/[step]/components/Step5Confirmation.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { usePassportStore } from '@/lib/stores/passportStore'

export function Step5Confirmation() {
  const router = useRouter()
  const { resetForm, submissionId } = usePassportStore()

  useEffect(() => {
    // If no submission ID, redirect to start
    if (!submissionId) {
      router.push('/dashboard/applications/passport/1')
    }
  }, [submissionId, router])

  const handleNewApplication = () => {
    resetForm()
    router.push('/dashboard/applications/passport/1')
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
        Your passport application has been received.
      </p>
      
      <div className="bg-card/90 rounded-lg p-4 mb-6 max-w-md mx-auto">
        <p className="text-sm text-card-foreground/50">Application Reference Number</p>
        <p className="text-lg font-mono font-bold text-card-foreground/90">{submissionId}</p>
      </div>
      
      <div className="space-y-4 text-left max-w-md mx-auto mb-8">
        <h3 className="font-medium text-card-foreground/90">What's Next?</h3>
        <ul className="prose space-y-2 text-sm text-card-foreground/60">
          <li>• Applicants MUST appear in person for Biometric Enrolment</li>
          <li>• Documents to present in person:
            <ul>
              <li>1. Original birth certificate and one photocopy </li>
              <li>2. Original National ID Card and one photocopy </li>
              <li>3. Three current passport size photos </li>
              <li>4. One photocopy of recommender's ID card </li>
              <li>5. Old passport for replacement plus photocopies of its last three pages </li>
              <li>6. Photocopies of parents' National ID cards (if available) or Death Certificates (if deceased) </li>
              <li>7. For a lost Passport, a sworn affidavit, a police abstract and an explanation letter are required </li>
              <li>8. For a mutilated Passport, an explanation letter is required to explain the circumstances of the mutilation </li>
            </ul>
          </li>
          <li>• Submit your documents as well as your Application Reference Number in person to the Immigration offices (Nairobi - Nyayo House, Mombasa - Regional Coordinator's Office, and Kisumu - Provincial HQs)</li>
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