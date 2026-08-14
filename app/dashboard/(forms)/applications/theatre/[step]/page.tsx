// app/(forms)/passport/[step]/page.tsx
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { ScrollToTop } from "@/components/scroll-to-top"
import { useStepValidation } from "@/hooks/theatre/useStepValidation"
import { Step1PersonalInfo } from "./components/Step1PersonalInfo"
import { Step2EquipmentDetails } from "./components/Step2EquipmentDetails"
import { Step3Review } from "./components/Step3Review"
import { Step4Confirmation } from "./components/Step4Confirmation"
import { StepPageClient } from "./StepPageClient"
import { FormSkeleton } from "../components/FormSkeleton"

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
