// components/auth-guard.tsx
"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect } from "react"
import { authClient } from "@/lib/auth/client"

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    authClient.getSession().then((result) => {
      const hasSession = !!(result.data?.session && result.data?.user)
      const isDashboardPage = pathname.startsWith("/dashboard")

      if (
        !isDashboardPage &&
        hasSession &&
        (pathname === "/auth/login" || pathname === "/auth/signup" || pathname === "/")
      ) {
        router.push("/dashboard")
        return
      }
    })
  }, [router, pathname])

  return <>{children}</>
}
