// components/auth-guard.tsx
"use client"

import { authClient } from '@/lib/auth/client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    authClient.getSession()
      .then((result) => {
        const hasSession = !!(result.data?.session && result.data?.user)
        const isDashboardPage = pathname.startsWith('/dashboard')
        
        // // If on dashboard and no session, redirect to login
        // if (isDashboardPage && !hasSession) {
        //   router.push('/auth/login')
        //   return
        // }
        
        // If on login/register and has session, redirect to dashboard
        if (!isDashboardPage && hasSession && 
            (pathname === '/auth/login' || pathname === '/auth/signup' || pathname === '/')) {
          router.push('/dashboard')
          return
        }
        
       
      })

      // .catch(() => {
      //   // router.push('/auth/login')
      //   return;
      // })
  }, [router, pathname])


  return <>{children}</>
}