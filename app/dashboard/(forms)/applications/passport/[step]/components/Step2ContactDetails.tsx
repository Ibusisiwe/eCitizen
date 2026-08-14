// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
"use client"

import { UseFormReturn } from "react-hook-form"
import { usePassportForm } from "@/hooks/passport/usePassportForm"
import { FullPassportData } from "@/lib/schemas/passport.schema"
import { ContactDetailsFields } from "../../components/ContactDetailsFields"
import { FormNavigation } from "../../components/FormNavigation"

export function Step2ContactDetails() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePassportForm(2)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Contact Details</h2>
      <p className="text-card-foreground/60 mb-6">Please provide your contact information.</p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <ContactDetailsFields form={form} />

        <FormNavigation
          currentStep={currentStep}
          totalSteps={4}
          onBack={goBack}
          onNext={handleNext}
          isSubmitting={isSubmitting}
          isLastStep={false}
        />
      </form>
    </div>
  )
}
