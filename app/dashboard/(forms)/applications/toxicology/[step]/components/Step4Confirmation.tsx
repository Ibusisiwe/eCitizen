// app/(forms)/passport/[step]/components/Step5Confirmation.tsx
"use client"

import { CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useToxicologyStore } from "@/lib/stores/toxicologyStore"

export function Step4Confirmation() {
  const router = useRouter()
  const { resetForm, submissionId } = useToxicologyStore()

  useEffect(() => {
    // If no submission ID, redirect to start
    if (!submissionId) {
      router.push("/dashboard/applications/toxicology/1")
    }
  }, [submissionId, router])

  const handleNewApplication = () => {
    resetForm()
    router.push("/dashboard/applications/toxicology/1")
  }

  return (
    <div className="py-12 text-center">
      <div className="mb-6 flex justify-center">
        <div className="rounded-full bg-green-100 p-4">
          <CheckCircle className="h-16 w-16 text-green-600" />
        </div>
      </div>

      <h2 className="text-card-foreground/90 mb-2 text-2xl font-bold">Application Submitted Successfully!</h2>

      <p className="text-card-foreground/60 mb-4">Your toxicology application has been received.</p>

      <div className="bg-card/90 mx-auto mb-6 max-w-md rounded-lg p-4">
        <p className="text-card-foreground/50 text-sm">Application Reference Number</p>
        <p className="text-card-foreground/90 font-mono text-lg font-bold">{submissionId}</p>
      </div>

      <div className="mx-auto mb-8 max-w-md space-y-4 text-left">
        <h3 className="text-card-foreground/90 font-medium">What's Next?</h3>
        <ul className="prose text-card-foreground/60 space-y-2 text-sm">
          <li>• Physically submit the samples for testing</li>
          <li>
            • What to carry:
            <ul>
              <li>1. Original National Identification card / Passport. </li>
              <li>
                2. Physical samples that you require to be tested. Kindly note some tests require samples to be taken on
                site e.g. Urine{" "}
              </li>
            </ul>
          </li>
        </ul>
      </div>

      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <Button onClick={handleNewApplication} variant="outline">
          Start New Application
        </Button>
        <Button onClick={() => router.push("/dashboard")}>Return to Home</Button>
      </div>
    </div>
  )
}
