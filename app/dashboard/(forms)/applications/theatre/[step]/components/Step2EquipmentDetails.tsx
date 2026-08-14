// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
"use client"

import { UseFormReturn } from "react-hook-form"
import { useTheatreForm } from "@/hooks/theatre/useTheatreForm"
import { EquipmentDetailsFields } from "../../components/EquipmentDetailsFields"
import { FormNavigation } from "../../components/FormNavigation"

export function Step2EquipmentDetails() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useTheatreForm(2)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Equipment Details</h2>
      <p className="text-card-foreground/60 mb-6">Please provide information on the equipment you're applying for.</p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <EquipmentDetailsFields form={form} />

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
