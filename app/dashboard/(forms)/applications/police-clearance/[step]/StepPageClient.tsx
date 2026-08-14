// app/(forms)/passport/[step]/StepPageClient.tsx
"use client"

import { ReactNode } from "react"
import { useStepValidation } from "@/hooks/police-clearance/useStepValidation"

interface StepPageClientProps {
  children: ReactNode
}

export function StepPageClient({ children }: StepPageClientProps) {
  useStepValidation()

  return <>{children}</>
}
