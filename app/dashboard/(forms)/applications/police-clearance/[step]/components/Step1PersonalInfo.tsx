// app/(forms)/passport/[step]/components/Step1PersonalInfo.tsx (Updated)
"use client"

import { useEffect, useState } from "react"
import { usePoliceClearanceForm } from "@/hooks/police-clearance/usePoliceClearanceForm"
import { FormNavigation } from "../../components/FormNavigation"
import { FormSkeleton } from "../../components/FormSkeleton"
import { PersonalInfoFields } from "../../components/PersonalInfoFields"

export function Step1PersonalInfo() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePoliceClearanceForm(1)
  const [isLoading, setIsLoading] = useState(true)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Personal Information</h2>
      <p className="text-card-foreground/60 mb-6">
        Please provide your details as they appear on your official government documents.
      </p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <PersonalInfoFields form={form} />

        <FormNavigation
          currentStep={currentStep}
          totalSteps={2}
          onBack={goBack}
          onNext={handleNext}
          isSubmitting={isSubmitting}
          isLastStep={false}
        />
      </form>
    </div>
  )
}
