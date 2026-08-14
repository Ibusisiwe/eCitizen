// app/(forms)/passport/components/FormNavigation.tsx
"use client"

import { ChevronLeft, ChevronRight, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FormNavigationProps {
  currentStep: number
  totalSteps: number
  onBack: () => void
  isSubmitting: boolean
  isLastStep: boolean
  onNext?: () => void
  className?: string
}

export function FormNavigation({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  isSubmitting,
  isLastStep,
  className,
}: FormNavigationProps) {
  return (
    <div className={cn("mt-8 flex items-center justify-between border-t pt-6", className)}>
      <Button
        type="button"
        variant="outline"
        onClick={onBack}
        disabled={currentStep === 1 || isSubmitting}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="h-4 w-4" />
        Back
      </Button>

      {isLastStep ? (
        <Button
          type="button"
          onClick={onNext}
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
        >
          {isSubmitting ? (
            "Submitting..."
          ) : (
            <>
              Submit Application
              <Send className="h-4 w-4" />
            </>
          )}
        </Button>
      ) : (
        <Button type="button" onClick={onNext} disabled={isSubmitting} className="flex items-center gap-2">
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
