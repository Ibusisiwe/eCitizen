// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
'use client'

import { usePassportForm } from '@/hooks/passport/usePassportForm'
import { UseFormReturn } from 'react-hook-form'
import { FullPassportData } from '@/lib/schemas/passport.schema'
import { FormNavigation } from '../../components/FormNavigation'
import { ContactDetailsFields } from '../../components/ContactDetailsFields'

export function Step2ContactDetails() {
  // const hookReturn = usePassportForm(2)
  // const form = hookReturn.form as UseFormReturn<FullPassportData>
  // const { onSubmit, goBack, isSubmitting, currentStep } = hookReturn

  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePassportForm(2)
  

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
      <h2 className="text-xl font-semibold mb-2">Contact Details</h2>
      <p className="text-card-foreground/60 mb-6">
        Please provide your contact information.
      </p>
      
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