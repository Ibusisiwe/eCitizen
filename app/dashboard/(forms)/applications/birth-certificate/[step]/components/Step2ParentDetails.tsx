// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
'use client'

import { useBirthCertificateForm } from '@/hooks/birth-certificate/useBirthCertificateForm'
import { UseFormReturn } from 'react-hook-form'
import { FullPassportData } from '@/lib/schemas/passport.schema'
import { FormNavigation } from '../../components/FormNavigation'
import { ParentDetailsFields } from '../../components/ParentDetailsFields'

export function Step2ParentDetails() {
  // const hookReturn = usePassportForm(2)
  // const form = hookReturn.form as UseFormReturn<FullPassportData>
  // const { onSubmit, goBack, isSubmitting, currentStep } = hookReturn

  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useBirthCertificateForm(2)
  

  //   const handleNext = () => {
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
  

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Parent's Details</h2>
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