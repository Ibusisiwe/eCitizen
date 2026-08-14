// app/(forms)/passport/components/FormProgress.tsx
"use client"

import { Check, Circle } from "lucide-react"
import { usePassportStore } from "@/lib/stores/passportStore"
import { cn } from "@/lib/utils"

const STEPS = [
  { id: 1, label: "Personal Info" },
  { id: 2, label: "Contact Details" },
  { id: 3, label: "Passport Details" },
  { id: 4, label: "Review" },
]

export function FormProgress() {
  const { currentStep } = usePassportStore()

  return (
    <nav aria-label="Progress">
      <ol className="flex flex-wrap items-center justify-center gap-4 overflow-auto p-3">
        {STEPS.map((step, index) => {
          const isComplete = currentStep > step.id
          const isCurrent = currentStep === step.id

          return (
            <li
              key={step.id}
              className={cn(
                "relative flex-1",
                index !== STEPS.length - 1 &&
                  "after:absolute after:top-1/2 after:left-0 after:h-0.5 after:w-full after:content-['']"
              )}
            >
              <div className="flex items-center">
                <div
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium",
                    isComplete && "bg-green-600 text-white",
                    isCurrent && "bg-card/60 text-card-foreground ring-ring ring-4",
                    !isComplete && !isCurrent && "bg-card/20 text-card-foreground/60"
                  )}
                >
                  {isComplete ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Circle className={cn("h-4 w-4", isCurrent && "text-card-foreground/60")} />
                  )}
                </div>
                <span
                  className={cn(
                    "ml-3 text-sm font-medium",
                    isComplete && "text-green-600",
                    isCurrent && "text-card-foreground/60",
                    !isComplete && !isCurrent && "text-card-foreground/50"
                  )}
                >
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
