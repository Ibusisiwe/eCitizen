// app/(forms)/passport/[step]/components/Step3PassportDetails.tsx
"use client"

import { UseFormReturn } from "react-hook-form"
import { usePassportForm } from "@/hooks/passport/usePassportForm"
import { FullPassportData } from "@/lib/schemas/passport.schema"
// import { Form } from '@/components/ui/form'
import { FormNavigation } from "../../components/FormNavigation"
import { PassportDetailsFields } from "../../components/PassportDetailsFields"

export function Step3PassportDetails() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePassportForm(3)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Passport Details</h2>
      <p className="text-card-foreground/60 mb-6">
        Please provide information about your passport type, previous passport, and travel plans.
      </p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <PassportDetailsFields form={form} />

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
