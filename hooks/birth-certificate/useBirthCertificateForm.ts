// hooks/usePassportForm.ts
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useBirthCertificateStore } from '@/lib/stores/birthCertStore'
import { 
  // personalInfoSchemaBase,
  // contactDetailsSchemaBase,
  // passportDetailsSchemaBase,
  childInfoSchema,
  parentDetailsSchema,
  fullBirthCertificateSchema,
  // FullPassportData,
} from '@/lib/schemas/birth.certificate.schema'
import { useEffect, useCallback, useMemo } from 'react'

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
    typeof data === 'object' && 
    data !== null && 
    'message' in data && 
    typeof (data as ApiErrorResponse).message === 'string'
  )
}

function isApiResponse(data: unknown): data is ApiResponse {
  return (
    typeof data === 'object' && 
    data !== null && 
    'applicationId' in data && 
    typeof (data as ApiResponse).applicationId === 'string'
  )
}

// // ✅ FIXED: Use specific ZodObject types instead of ZodType<any>
// type StepSchema = 
//   | typeof personalInfoSchema
//   | typeof contactDetailsSchema
//   | typeof passportDetailsSchema

// // Step schemas for validation
// const STEP_SCHEMAS: { [key: number]: StepSchema } = {
//   1: personalInfoSchema,
//   2: contactDetailsSchema,
//   3: passportDetailsSchema,
// }

// // ✅ FIXED: Helper to get schema with proper typing
// function getStepSchema(step: number): z.ZodObject<any> {
//   if (step === 1) return personalInfoSchema as z.ZodObject<any>
//   if (step === 2) return contactDetailsSchema as z.ZodObject<any>
//   if (step === 3) return passportDetailsSchema as z.ZodObject<any>
//   return z.object({}) as z.ZodObject<any>
// }

export function useBirthCertificateForm(step: number) {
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
  } = useBirthCertificateStore()

  // ✅ Memoize schema to prevent recreation
  const stepSchema = useMemo(() => {
    const schemas = {
      1: childInfoSchema,
      2: parentDetailsSchema,
    }
    return schemas[step as 1 | 2] || z.object({})
  }, [step])

  const defaultValues = formData || {}

  const form = useForm({
    resolver: zodResolver(stepSchema as any),
    defaultValues: defaultValues,
    mode: 'onChange',
  })

  // ✅ Optimize useEffect with useCallback
  const resetForm = useCallback(() => {
    if (formData) {
      form.reset(formData as any)
    }
  }, [form, formData])

  useEffect(() => {
    resetForm()
  }, [step, resetForm])

  // ✅ Memoized validation
  const isCurrentStepValid = useCallback((): boolean => {
    const values = form.getValues()
    const result = stepSchema.safeParse(values)
    return result.success
  }, [form, stepSchema])

  // ✅ Memoized submit handler
  const onSubmit = useCallback(async (data: any) => {
    clearErrors()
    
    const result = stepSchema.safeParse(data)
    
    if (!result.success) {
      result.error.issues.forEach((err) => {
        const path = err.path.join('.') as any
        form.setError(path, { 
          message: err.message 
        })
      })
      return
    }
    
    updateFormData(data)

    if (step === 2) {
      setCurrentStep(3)
      router.push('/dashboard/applications/birth-certificate/3')
    } else if (step < 2) {
      const nextStep = step + 1
      setCurrentStep(nextStep)
      router.push(`/dashboard/applications/birth-certificate/${nextStep}`)
    }
  }, [step, stepSchema, form, updateFormData, setCurrentStep, router, clearErrors])

  // ✅ Memoized submission
  const submitApplication = useCallback(async () => {
    try {
      setSubmitting(true)
      
      const fullValidation = fullBirthCertificateSchema.safeParse(formData)
      
      if (!fullValidation.success) {
        const errors: Record<string, string[]> = {}
        fullValidation.error.issues.forEach((err) => {
          const path = err.path.join('.')
          if (!errors[path]) {
            errors[path] = []
          }
          errors[path].push(err.message)
        })
        setErrors(errors)
        throw new Error('Please fix all validation errors')
      }
      
      const response = await fetch('/api/forms/birth-cert/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fullValidation.data),
      })

      const responseData: unknown = await response.json()

      if (!response.ok) {
        if (isApiErrorResponse(responseData)) {
          throw new Error(responseData.message)
        }
        throw new Error('Submission failed: Unknown error')
      }

      if (!isApiResponse(responseData)) {
        throw new Error('Invalid response format from server')
      }

      setSubmissionId(responseData.applicationId)
      const nextStep = step + 1
      setCurrentStep(nextStep)
      router.push('/dashboard/applications/birth-certificate/4')
      
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Failed to submit application. Please try again.'
      
      setErrors({
        submit: [errorMessage]
      })
    } finally {
      setSubmitting(false)
    }
  }, [formData, router, setSubmitting, setErrors])

  // ✅ Memoized error getter
  const getCurrentStepErrors = useCallback(() => {
    const data = form.getValues()
    const result = stepSchema.safeParse(data)
    if (!result.success) {
      const errors: Record<string, string[]> = {}
      result.error.issues.forEach((err) => {
        const path = err.path.join('.')
        if (!errors[path]) {
          errors[path] = []
        }
        errors[path].push(err.message)
      })
      return errors
    }
    return null
  }, [form, stepSchema])

  // ✅ Memoized navigation
  const goToStep = useCallback((targetStep: number) => {
    setCurrentStep(targetStep)
    router.push(`/dashboard/applications/birth-certificate/${targetStep}`)
  }, [setCurrentStep, router])

  // ✅ Memoized back navigation
  const goBack = useCallback(() => {
    if (currentStep > 1) {
      goToStep(currentStep - 1)
    }
  }, [currentStep, goToStep])

  // ✅ Memoize return object to prevent unnecessary re-renders
  return useMemo(() => ({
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
  }), [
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
  ])
}