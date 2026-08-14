// app/(forms)/passport/[step]/components/Step4Review.tsx
'use client'

import { usePassportForm } from '@/hooks/passport/usePassportForm'
import { usePassportStore } from '@/lib/stores/passportStore'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Edit, Check } from 'lucide-react'
import { FormNavigation } from '../../components/FormNavigation'

export function Step4Review() {
  const { submitApplication, isSubmitting, currentStep, goBack, goToStep } = usePassportForm(4)
  const { formData, setCurrentStep } = usePassportStore()

  // const handleNext = () => {
  //     goToStep(currentStep + 1)  // Pass the next step number
  //   }

  
  const handleNext = async () => {
      // This will trigger validation and call onSubmit if valid
      // onSubmit already handles navigation to next step
      await submitApplication()
    }

  const sections = [
    {
      title: 'Personal Information',
      step: 1,
      data: {
        'Full Name': `${formData.firstName || ''} ${formData.middleName || ''} ${formData.lastName || ''}`.trim(),
        'Gender': formData.gender || 'None',
        'Date of Birth': formData.dateOfBirth || 'Not provided',
        'ID Number': formData.idNumber || 'Not provided',
        'Place of Birth': `${formData.placeOfBirth?.town || ''}${formData.placeOfBirth?.town && formData.placeOfBirth?.constituency ? ', ' : ''}${formData.placeOfBirth?.constituency || ''}${(formData.placeOfBirth?.town || formData.placeOfBirth?.constituency) && formData.placeOfBirth?.county ? ', ' : ''}${formData.placeOfBirth?.county || ''}`.trim() || 'Not provided',
      }
    },
    {
      title: 'Contact Details',
      step: 2,
      data: {
        'Email': formData.email || 'Not provided',
        'Phone': formData.phone || 'Not provided',
        'Address': formData.address ? 
          `${formData.address.street || ''} ${formData.address.aptUnit || ''}${formData.address.street || formData.address.aptUnit ? ', ' : ''}${formData.address.town || ''}${formData.address.town && formData.address.constituency ? ', ' : ''}${formData.address.constituency || ''}`.trim() || 'Not provided' 
          : 'Not provided',
        'Mailing Address Same': formData.mailingAddressSame ? 'Yes' : 'No',
        ...(!formData.mailingAddressSame && formData.mailingAddress ? {
          'Mailing Address': `${formData.mailingAddress.street || ''} ${formData.mailingAddress.aptUnit || ''}${formData.mailingAddress.street || formData.mailingAddress.aptUnit ? ', ' : ''}${formData.mailingAddress.town || ''}${formData.mailingAddress.town && formData.mailingAddress.constituency ? ', ' : ''}${formData.mailingAddress.constituency || ''}`.trim() || 'Not provided',
        } : {}),
      }
    },
    {
      title: 'Passport Details',
      step: 3,
      data: {
        'Passport Type': formData.passportType ? 
          formData.passportType.charAt(0).toUpperCase() + formData.passportType.slice(1) 
          : 'Not provided',
        'Has Previous Passport': formData.hasPreviousPassport ? 'Yes' : 'No',
        ...(formData.hasPreviousPassport ? {
          'Previous Passport Number': formData.previousPassportNumber || 'Not provided',
        } : {}),
        'Planned Travel': formData.travelPlans?.hasPlannedTravel ? 'Yes' : 'No',
        ...(formData.travelPlans?.hasPlannedTravel ? {
          'Travel Date': formData.travelPlans?.travelDate || 'Not specified',
          'Destination': formData.travelPlans?.destination || 'Not specified',
        } : {}),
        'Emergency Contact Name': formData.emergencyContact?.name || 'Not provided',
        'Emergency Contact Phone': formData.emergencyContact?.phone || 'Not provided',
      }
    },
  ]

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Review Your Application</h2>
      <p className="text-card-foreground/60 mb-6">
        Please review all information carefully before submitting. You can edit any section by clicking the edit button.
      </p>

      <div className="space-y-6">
        {sections.map((section) => (
          <Card key={section.step}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">{section.title}</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  // onClick={() => setCurrentStep(section.step)}
                  onClick={() => goToStep(section.step)}
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
              </div>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(section.data).map(([label, value]) => (
                  <div key={label} className="space-y-1">
                    <dt className="text-sm font-medium text-card-foreground/50">{label}</dt>
                    <dd className="text-sm text-card-foreground/90">{value || 'Not provided'}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-4 bg-card/80 border border-card-foreground/30 rounded-lg">
        <h4 className="font-medium text-card-foreground/90 flex items-center gap-2">
          <Check className="w-5 h-5" />
          Before Submitting
        </h4>
        <ul className="mt-2 text-sm text-card-foreground/80 list-disc list-inside space-y-1">
          <li>All information is accurate and complete</li>
          <li>You consent to the processing of your information</li>
        </ul>
      </div>

      <FormNavigation
        currentStep={currentStep}
        totalSteps={5}
        onBack={goBack}
        onNext={handleNext}
        isSubmitting={isSubmitting}
        isLastStep={true}
      />
    </div>
  )
}