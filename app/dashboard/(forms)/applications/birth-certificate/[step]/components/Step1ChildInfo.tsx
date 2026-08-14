"use client"

import { useEffect, useState } from "react"
import { useBirthCertificateForm } from "@/hooks/birth-certificate/useBirthCertificateForm"
import { ChildInfoFields } from "../../components/ChildInfoFields"
import { FormNavigation } from "../../components/FormNavigation"
import { FormSkeleton } from "../../components/FormSkeleton"

export function Step1ChildInfo() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useBirthCertificateForm(1)

  const handleNext = () => {
    form.handleSubmit(onSubmit)()
  }

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Child's Information</h2>
      <p className="text-card-foreground/60 mb-6">Please provide the child's details.</p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <ChildInfoFields form={form} />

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
