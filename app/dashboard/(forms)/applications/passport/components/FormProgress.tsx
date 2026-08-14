// app/(forms)/passport/components/FormProgress.tsx
'use client'

import { usePassportStore } from '@/lib/stores/passportStore'
import { Check, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = [
  { id: 1, label: 'Personal Info' },
  { id: 2, label: 'Contact Details' },
  { id: 3, label: 'Passport Details' },
  { id: 4, label: 'Review' },
]

export function FormProgress() {
  const { currentStep } = usePassportStore()

  return (
    <nav aria-label="Progress">
      <ol className="flex items-center flex-wrap justify-center overflow-auto p-3 gap-4">
        {STEPS.map((step, index) => {
          const isComplete = currentStep > step.id
          const isCurrent = currentStep === step.id

          return (
            <li key={step.id} className={cn(
              "relative flex-1",
              index !== STEPS.length - 1 && "after:content-[''] after:absolute after:top-1/2 after:left-0 after:w-full after:h-0.5"
            )}>
              <div className="flex items-center">
                <div className={cn(
                  "relative flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium",
                  isComplete && "bg-green-600 text-white",
                  isCurrent && "bg-card/60 text-card-foreground ring-4 ring-ring",
                  !isComplete && !isCurrent && "bg-card/20 text-card-foreground/60"
                )}>
                  {isComplete ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Circle className={cn(
                      "w-4 h-4",
                      isCurrent && "text-card-foreground/60"
                    )} />
                  )}
                </div>
                <span className={cn(
                  "ml-3 text-sm font-medium",
                  isComplete && "text-green-600",
                  isCurrent && "text-card-foreground/60",
                  !isComplete && !isCurrent && "text-card-foreground/50"
                )}>
                  {step.label}
                </span>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}