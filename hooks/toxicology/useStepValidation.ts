// hooks/useStepValidation.ts
"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { useToxicologyStore } from "@/lib/stores/toxicologyStore"

export function useStepValidation() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentStep } = useToxicologyStore()

  useEffect(() => {
    const pathStep = parseInt(pathname.split("/").pop() || "1")

    // If user tries to access a step they shouldn't be on
    if (pathStep > currentStep + 1) {
      router.push(`/dashboard/applications/toxicology/${currentStep}`)
    }
  }, [pathname, currentStep, router])
}
