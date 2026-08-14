// hooks/usePassportForm.ts
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useCallback, useEffect, useMemo } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  contactDetailsSchema,
  fullPassportSchema,
  passportDetailsSchema,
  personalInfoSchema,
} from "@/lib/schemas/passport.schema"
import { usePassportStore } from "@/lib/stores/passportStore"

// API Response Types
interface ApiResponse {
  applicationId: string
  message?: string
}

interface ApiErrorResponse {
  message: string
  errors?: Record<string, string[]>
}

// Type Guard Functions
function isApiErrorResponse(data: unknown): data is ApiErrorResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof (data as ApiErrorResponse).message === "string"
  )
}

function isApiResponse(data: unknown): data is ApiResponse {
  return (
    typeof data === "object" &&
    data !== null &&
    "applicationId" in data &&
    typeof (data as ApiResponse).applicationId === "string"
  )
}

export function usePassportForm(step: number) {
  const router = useRouter()
  const {
    currentStep,
    formData,
    updateFormData,
    setCurrentStep,
    isSubmitting,
    setSubmitting,
    setErrors,
    clearErrors,
    setSubmissionId,
  } = usePassportStore()

  const stepSchema = useMemo(() => {
    const schemas = {
      1: personalInfoSchema,
      2: contactDetailsSchema,
      3: passportDetailsSchema,
    }
    return schemas[step as 1 | 2 | 3] || z.object({})
  }, [step])

  const defaultValues = formData || {}

  const form = useForm({
    resolver: zodResolver(stepSchema as any),
    defaultValues: defaultValues,
    mode: "onChange",
  })

  const resetForm = useCallback(() => {
    if (formData) {
      form.reset(formData as any)
    }
  }, [form, formData])

  useEffect(() => {
    resetForm()
  }, [step, resetForm])

  const isCurrentStepValid = useCallback((): boolean => {
    const values = form.getValues()
    const result = stepSchema.safeParse(values)
    return result.success
  }, [form, stepSchema])

  const onSubmit = useCallback(
    async (data: any) => {
      clearErrors()

      const result = stepSchema.safeParse(data)

      if (!result.success) {
        result.error.issues.forEach((err) => {
          const path = err.path.join(".") as any
          form.setError(path, {
            message: err.message,
          })
        })
        return
      }

      updateFormData(data)

      if (step === 3) {
        setCurrentStep(4)
        router.push("/dashboard/applications/passport/4")
      } else if (step < 3) {
        const nextStep = step + 1
        setCurrentStep(nextStep)
        router.push(`/dashboard/applications/passport/${nextStep}`)
      }
    },
    [step, stepSchema, form, updateFormData, setCurrentStep, router, clearErrors]
  )

  const submitApplication = useCallback(async () => {
    try {
      setSubmitting(true)

      const fullValidation = fullPassportSchema.safeParse(formData)

      if (!fullValidation.success) {
        const errors: Record<string, string[]> = {}
        fullValidation.error.issues.forEach((err) => {
          const path = err.path.join(".")
          if (!errors[path]) {
            errors[path] = []
          }
          errors[path].push(err.message)
        })
        setErrors(errors)
        throw new Error("Please fix all validation errors")
      }

      const response = await fetch("/api/forms/passport/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullValidation.data),
      })

      const responseData: unknown = await response.json()

      if (!response.ok) {
        if (isApiErrorResponse(responseData)) {
          throw new Error(responseData.message)
        }
        throw new Error("Submission failed: Unknown error")
      }

      if (!isApiResponse(responseData)) {
        throw new Error("Invalid response format from server")
      }

      setSubmissionId(responseData.applicationId)
      const nextStep = step + 1
      setCurrentStep(nextStep)
      router.push("/dashboard/applications/passport/5")
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to submit application. Please try again."

      setErrors({
        submit: [errorMessage],
      })
    } finally {
      setSubmitting(false)
    }
  }, [formData, router, setSubmitting, setErrors])

  const getCurrentStepErrors = useCallback(() => {
    const data = form.getValues()
    const result = stepSchema.safeParse(data)
    if (!result.success) {
      const errors: Record<string, string[]> = {}
      result.error.issues.forEach((err) => {
        const path = err.path.join(".")
        if (!errors[path]) {
          errors[path] = []
        }
        errors[path].push(err.message)
      })
      return errors
    }
    return null
  }, [form, stepSchema])

  const goToStep = useCallback(
    (targetStep: number) => {
      setCurrentStep(targetStep)
      router.push(`/dashboard/applications/passport/${targetStep}`)
    },
    [setCurrentStep, router]
  )

  const goBack = useCallback(() => {
    if (currentStep > 1) {
      goToStep(currentStep - 1)
    }
  }, [currentStep, goToStep])

  return useMemo(
    () => ({
      form,
      onSubmit,
      submitApplication,
      isSubmitting,
      currentStep,
      formData,
      goToStep,
      goBack,
      isCurrentStepValid,
      getCurrentStepErrors,
      isStep1: step === 1,
      isStep2: step === 2,
      isStep3: step === 3,
    }),
    [
      form,
      onSubmit,
      submitApplication,
      isSubmitting,
      currentStep,
      formData,
      goToStep,
      goBack,
      isCurrentStepValid,
      getCurrentStepErrors,
      step,
    ]
  )
}
