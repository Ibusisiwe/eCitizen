// app/(forms)/passport/[step]/StepPageClient.tsx
'use client' // ✅ Client Component

import { ReactNode } from 'react'
import { useStepValidation } from '@/hooks/birth-certificate/useStepValidation'


interface StepPageClientProps {
  children: ReactNode
}

export function StepPageClient({ children }: StepPageClientProps) {
  // ✅ Hook can now be used in client component
  useStepValidation()
  
  return <>{children}</>
}