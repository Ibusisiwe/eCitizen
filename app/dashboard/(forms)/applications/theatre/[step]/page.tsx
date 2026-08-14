// app/(forms)/passport/[step]/page.tsx
import { Step1PersonalInfo } from './components/Step1PersonalInfo'
import { Step2EquipmentDetails } from './components/Step2EquipmentDetails'
import { Step3Review } from './components/Step3Review'
import { Step4Confirmation } from './components/Step4Confirmation'
import { Suspense } from 'react'
import { FormSkeleton } from '../components/FormSkeleton'
import { notFound } from 'next/navigation'
import { useStepValidation } from '@/hooks/theatre/useStepValidation'
import { StepPageClient } from './StepPageClient'
import { ScrollToTop } from '@/components/scroll-to-top'

interface StepPageProps {
  params: Promise<{
    step: string
  }>
}

const STEP_COMPONENTS: Record<number, React.ComponentType> = {
  1: Step1PersonalInfo,
  2: Step2EquipmentDetails,
  3: Step3Review,
  4: Step4Confirmation,
}

// ✅ FIX: Make the component async and await params
export default async function StepPage({ params }: StepPageProps) {
  // Unwrap the params Promise
  const { step } = await params
  
  const stepNumber = parseInt(step)
  
  // Validate step number
  if (isNaN(stepNumber) || stepNumber < 1 || stepNumber > 5) {
    notFound()
  }

  const StepComponent = STEP_COMPONENTS[stepNumber]

  if (!StepComponent) {
    notFound()
  }

  return (
    <Suspense fallback={<FormSkeleton />}>
      <StepPageClient>
        <ScrollToTop />
        <StepComponent />
      </StepPageClient>
    </Suspense>
  )
}

// Generate static params for all steps
export function generateStaticParams() {
  return Array.from({ length: 4 }, (_, i) => ({
    step: String(i + 1),
  }))
}