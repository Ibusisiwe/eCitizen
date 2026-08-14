'use client'

import { authClient } from '@/lib/auth/client'
import { useState, useEffect, useMemo } from "react"
import type { Session } from '@/lib/auth/types'


interface UserProfile {
  phone: string
  governmentId: string
}

interface ApiResponse {
  success: boolean
  user: UserProfile
  message?: string
}


export function ProfileInfo() {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<UserProfile | null>(null)
    const [loading, setLoading] = useState(true)
     const [error, setError] = useState<string | null>(null)
  
    useEffect(() => {
      authClient.getSession().then((result) => {
        if (result.data?.session && result.data?.user) {
          setSession(result.data);
        }
        setLoading(false);
      }).catch(() => {
        setLoading(false)
      })

       fetchUserProfile()

    }, []);

    const fetchUserProfile = async () => {
    try {
      const response = await fetch('/api/user/details')
      const data = await response.json() as ApiResponse
      
      if (data.success) {
        setUser(data.user)
      } else {
        setError(data.message || 'Failed to load profile')
      }
    } catch (error) {
      setError('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }
  
    const userData = useMemo(() => {
      // If session exists, use real user data
      if (session?.user) {
        return {
          name: session.user.name || 'User',
          email: session.user.email || 'user@example.com',
        }
      }
      // Fallback/loading state
      return {
        name: "Loading...",
        email: "Loading...",
      }
    }, [session])
  

     // Reusable field component
  const ProfileField = ({ label, value }: { label: string; value: string }) => (
    <div className="flex flex-wrap items-center gap-3 py-2 border-b border-muted last:border-0">
      <span className="text-sm font-medium w-28">{label}</span>
      <span className="text-sm font-mono w-58 overflow-x-auto bg-background px-3 py-1 border border-muted rounded-full">
        {value}
      </span>
    </div>
  );

  return (
      <div className="border border-muted rounded-xl bg-background p-6 shadow-sm hover:shadow-md transition-shadow">
        <ProfileField label="Name" value={userData.name} />
        <ProfileField label="Email" value={userData.email} />
        <ProfileField label="ID Number" value={user?.governmentId || `loading`} />
        <ProfileField label="Phone Number"  value={
    user?.phone 
      ? `+254 ${user.phone.replace(/(\d{3})/g, '$1 ').trim()}`
      : 'loading'
  }  />
      </div>
  );
}
