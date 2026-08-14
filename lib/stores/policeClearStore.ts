// lib/stores/passportStore.ts
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { FullPoliceClearanceData } from '@/lib/schemas/police.clear.schema'

interface PoliceClearanceStore {
  currentStep: number
  formData: Partial<FullPoliceClearanceData>
  isSubmitting: boolean
  submissionId: string | null
  errors: Record<string, string[]>
  
  // Actions
  setCurrentStep: (step: number) => void
  updateFormData: (data: Partial<FullPoliceClearanceData>) => void
  setSubmitting: (isSubmitting: boolean) => void
  setSubmissionId: (id: string) => void
  setErrors: (errors: Record<string, string[]>) => void
  clearErrors: () => void
  resetForm: () => void
}

const initialState = {
  currentStep: 1,
  formData: {},
  isSubmitting: false,
  submissionId: null,
  errors: {},
}

export const usePoliceClearanceStore = create<PoliceClearanceStore>()(
  persist(
    (set) => ({
      ...initialState,
      
      setCurrentStep: (step) => set({ currentStep: step }),
      
      updateFormData: (data) => set((state) => ({
        formData: { ...state.formData, ...data }
      })),
      
      setSubmitting: (isSubmitting) => set({ isSubmitting }),
      
      setSubmissionId: (id) => set({ submissionId: id }),
      
      setErrors: (errors) => set({ errors }),
      
      clearErrors: () => set({ errors: {} }),
      
      resetForm: () => {
        set(initialState)
        // Optionally clear localStorage
        localStorage.removeItem('police-clearance-storage')
      },
    }),
    {
      name: 'police-clearance-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentStep: state.currentStep,
        formData: state.formData,
        submissionId: state.submissionId,
      }),
    }
  )
)