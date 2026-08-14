// app/(forms)/passport/[step]/components/Step3PassportDetails.tsx
'use client'

import { usePassportForm } from '@/hooks/passport/usePassportForm'
import { UseFormReturn } from 'react-hook-form'
import { FullPassportData } from '@/lib/schemas/passport.schema'
// import { Form } from '@/components/ui/form'
import { FormNavigation } from '../../components/FormNavigation'
import { PassportDetailsFields } from '../../components/PassportDetailsFields'

export function Step3PassportDetails() {
  // const hookReturn = usePassportForm(3)
  // const form = hookReturn.form as UseFormReturn<FullPassportData>
  // const { onSubmit, goBack, isSubmitting, currentStep } = usePassportForm(3)

  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = usePassportForm(3)
  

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
      <h2 className="text-xl font-semibold mb-2">Passport Details</h2>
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