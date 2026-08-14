// app/(forms)/passport/[step]/components/Step1PersonalInfo.tsx (Updated)
'use client'

import { usePoliceClearanceForm } from '@/hooks/police-clearance/usePoliceClearanceForm'
import { FormNavigation } from '../../components/FormNavigation'
import { PersonalInfoFields } from '../../components/PersonalInfoFields'
import { FormSkeleton } from '../../components/FormSkeleton'
import { useEffect, useState } from 'react'

export function Step1PersonalInfo() {
  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePoliceClearanceForm(1)
  const [isLoading, setIsLoading] = useState(true)


  // const handleNext = () => {
  //   // ✅ FIXED: Only proceed if valid
  //   if (isCurrentStepValid()) {
  //     goToStep(currentStep + 1)
  //   } else {
  //     // Trigger form validation to show errors
  //     form.trigger()
  //   }
  // }

  const handleNext = () => {
    // This will trigger validation and call onSubmit if valid
    // onSubmit already handles navigation to next step
    form.handleSubmit(onSubmit)();
  }

  // useEffect(() => {
  //   // Simulate loading state for demonstration
  //   const timer = setTimeout(() => setIsLoading(false), 1000)
  //   return () => clearTimeout(timer)
  // }, [])

  // if (isLoading) {
  //   return <FormSkeleton />
  // }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Personal Information</h2>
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