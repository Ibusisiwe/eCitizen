// hooks/useStepValidation.ts
"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { usePassportStore } from "@/lib/stores/passportStore"

export function useStepValidation() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentStep } = usePassportStore()

  useEffect(() => {
    const pathStep = parseInt(pathname.split("/").pop() || "1")

    if (pathStep > currentStep + 1) {
      router.push(`/dashboard/applications/passport/${currentStep}`)
    }
  }, [pathname, currentStep, router])
}
