// hooks/useStepValidation.ts
"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { useBirthCertificateStore } from "@/lib/stores/birthCertStore"

export function useStepValidation() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentStep } = useBirthCertificateStore()

  useEffect(() => {
    const pathStep = parseInt(pathname.split("/").pop() || "1")

    if (pathStep > currentStep + 1) {
      router.push(`/dashboard/applications/birth-certificate/${currentStep}`)
    }
  }, [pathname, currentStep, router])
}
