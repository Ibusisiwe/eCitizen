// app/(forms)/passport/[step]/components/Step2ContactDetails.tsx
'use client'

import { UseFormReturn } from 'react-hook-form'
import { FormNavigation } from '../../components/FormNavigation'
import { EquipmentDetailsFields } from '../../components/EquipmentDetailsFields'
import { useTheatreForm } from '@/hooks/theatre/useTheatreForm'

export function Step2EquipmentDetails() {
  // const hookReturn = usePassportForm(2)
  // const form = hookReturn.form as UseFormReturn<FullPassportData>
  // const { onSubmit, goBack, isSubmitting, currentStep } = hookReturn

  const { form, onSubmit, goBack, goToStep, isSubmitting, currentStep, isCurrentStepValid } = useTheatreForm(2)
  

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
      <h2 className="text-xl font-semibold mb-2">Equipment Details</h2>
      <p className="text-card-foreground/60 mb-6">
        Please provide information on the equipment you're applying for.
      </p>
      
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