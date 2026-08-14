// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
"use client"

import { UseFormReturn } from "react-hook-form"
import { useBirthCertificateForm } from "@/hooks/birth-certificate/useBirthCertificateForm"
import { FullPassportData } from "@/lib/schemas/passport.schema"
import { FormNavigation } from "../../components/FormNavigation"
import { ParentDetailsFields } from "../../components/ParentDetailsFields"

export function Step2ParentDetails() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useBirthCertificateForm(2)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Parent's Details</h2>
      <p className="text-card-foreground/60 mb-6">
        Please provide the parent's details as they appear on official government documents.
      </p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <ParentDetailsFields form={form} />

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
