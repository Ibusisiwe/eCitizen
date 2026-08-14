// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
"use client"

import { UseFormReturn } from "react-hook-form"
import { useToxicologyForm } from "@/hooks/toxicology/useToxicologyForm"
import { FullPassportData } from "@/lib/schemas/passport.schema"
import { FormNavigation } from "../../components/FormNavigation"
import { SampleDetailsFields } from "../../components/SampleDetailsFields"

export function Step2SampleDetails() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useToxicologyForm(2)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Sample Details</h2>
      <p className="text-card-foreground/60 mb-6">Please provide sample details.</p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <SampleDetailsFields form={form} />

        <FormNavigation
          currentStep={currentStep}
          totalSteps={3}
          onBack={goBack}
          onNext={handleNext}
          isSubmitting={isSubmitting}
          isLastStep={false}
        />
      </form>
    </div>
  )
}
