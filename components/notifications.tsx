// app/dashboard/notifications/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { Notification } from '@/lib/types/notifications'

// Define the API response type
type ApiResponse = {
  success: boolean
  notifications?: Notification[]
  message?: string
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications?limit=100')
      const data = await response.json() as ApiResponse
      
      if (data.success && data.notifications) {
        setNotifications(data.notifications)
      } else {
        // Handle error case
        console.error('Failed to fetch notifications:', data.message)
      }
    } catch (error) {
      console.error('Error fetching notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 border-4 border-muted-foreground border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-muted-foreground/60">Loading notifications...</p>
        </div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-12 bg-muted rounded-lg">
          <p className="text-muted-foreground/80 text-lg">No notifications</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-background rounded-lg border p-4 transition-all`}
            >
              <div className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={`text-sm font-medium`}>
                        {notification.title}
                      </h3>
                      <p className="text-sm text-muted-foreground/60 mt-1">
                        {notification.message}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-muted-foreground/40">
                      {new Date(notification.createdAt).toLocaleString()}
                    </span>
                    {notification.applicationReference && (
                      <span className="text-xs text-muted-foreground/40">
                        Ref: {notification.applicationReference}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            
            </div>
          ))}
        </div>
      )}
    </div>
  )
}