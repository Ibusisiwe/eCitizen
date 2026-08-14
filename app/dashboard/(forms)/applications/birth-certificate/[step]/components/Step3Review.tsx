// app/(forms)/passport/[step]/components/Step4Review.tsx
"use client"

import { Check, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useBirthCertificateForm } from "@/hooks/birth-certificate/useBirthCertificateForm"
import { useBirthCertificateStore } from "@/lib/stores/birthCertStore"
import { FormNavigation } from "../../components/FormNavigation"

export function Step3Review() {
  const { submitApplication, isSubmitting, currentStep, goBack, goToStep } = useBirthCertificateForm(3)
  const { formData, setCurrentStep } = useBirthCertificateStore()

  const handleNext = async () => {
    await submitApplication()
  }

  const sections = [
    {
      title: "Child Information",
      step: 1,
      data: {
        "Full Name":
          `${formData.firstNameChild || ""} ${formData.middleNameChild || ""} ${formData.lastNameChild || ""}`.trim(),
        Gender: formData.genderChild || "None",
        "Date of Birth": formData.dateOfBirthChild || "Not provided",
        "Entry/Notification Number": formData.notificationNumber || "Not provided",
        "Place of Birth":
          `${formData.placeOfBirth?.town || ""}${formData.placeOfBirth?.town && formData.placeOfBirth?.constituency ? ", " : ""}${formData.placeOfBirth?.constituency || ""}${(formData.placeOfBirth?.town || formData.placeOfBirth?.constituency) && formData.placeOfBirth?.county ? ", " : ""}${formData.placeOfBirth?.county || ""}`.trim() ||
          "Not provided",
      },
    },
    {
      title: "Parent Details",
      step: 2,
      data: {
        "Full Name":
          `${formData.firstNameParent || ""} ${formData.middleNameParent || ""} ${formData.lastNameParent || ""}`.trim(),
        Gender: formData.genderParent || "None",
        "Date of Birth": formData.dateOfBirthParent || "Not provided",
        "ID Number": formData.idNumber || "Not provided",
        Phone: formData.phone || "Not provided",
        Address:
          `${formData.address?.town || ""}${formData.address?.town && formData.address?.constituency ? ", " : ""}${formData.address?.constituency || ""}${(formData.address?.town || formData.address?.constituency) && formData.address?.county ? ", " : ""}${formData.address?.county || ""}`.trim() ||
          "Not provided",
      },
    },
  ]

  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold">Review Your Application</h2>
      <p className="text-card-foreground/60 mb-6">
        Please review all information carefully before submitting. You can edit any section by clicking the edit button.
      </p>

      <div className="space-y-6">
        {sections.map((section) => (
          <Card key={section.step}>
            <CardContent className="pt-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-medium">{section.title}</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  // onClick={() => setCurrentStep(section.step)}
                  onClick={() => goToStep(section.step)}
                  className="flex items-center gap-2"
                >
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
              </div>
              <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {Object.entries(section.data).map(([label, value]) => (
                  <div key={label} className="space-y-1">
                    <dt className="text-card-foreground/50 text-sm font-medium">{label}</dt>
                    <dd className="text-card-foreground/90 text-sm">{value || "Not provided"}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="bg-card/80 border-card-foreground/30 mt-6 rounded-lg border p-4">
        <h4 className="text-card-foreground/90 flex items-center gap-2 font-medium">
          <Check className="h-5 w-5" />
          Before Submitting
        </h4>
        <ul className="text-card-foreground/80 mt-2 list-inside list-disc space-y-1 text-sm">
          <li>All information is accurate and complete</li>
          <li>You consent to the processing of your information</li>
        </ul>
      </div>

      <FormNavigation
        currentStep={currentStep}
        totalSteps={4}
        onBack={goBack}
        onNext={handleNext}
        isSubmitting={isSubmitting}
        isLastStep={true}
      />
    </div>
  )
}
