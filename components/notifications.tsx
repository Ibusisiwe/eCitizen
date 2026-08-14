// app/dashboard/notifications/page.tsx
"use client"

import { useEffect, useState } from "react"
import { Notification } from "@/lib/types/notifications"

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
      const response = await fetch("/api/notifications?limit=100")
      const data = (await response.json()) as ApiResponse

      if (data.success && data.notifications) {
        setNotifications(data.notifications)
      } else {
        // Handle error case
        console.error("Failed to fetch notifications:", data.message)
      }
    } catch (error) {
      console.error("Error fetching notifications:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between"></div>

      {loading ? (
        <div className="py-12 text-center">
          <div className="border-muted-foreground mx-auto h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"></div>
          <p className="text-muted-foreground/60 mt-4">Loading notifications...</p>
        </div>
      ) : notifications.length === 0 ? (
        <div className="bg-muted rounded-lg py-12 text-center">
          <p className="text-muted-foreground/80 text-lg">No notifications</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className={`bg-background rounded-lg border p-4 transition-all`}>
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={`text-sm font-medium`}>{notification.title}</h3>
                      <p className="text-muted-foreground/60 mt-1 text-sm">{notification.message}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-4">
                    <span className="text-muted-foreground/40 text-xs">
                      {new Date(notification.createdAt).toLocaleString()}
                    </span>
                    {notification.applicationReference && (
                      <span className="text-muted-foreground/40 text-xs">Ref: {notification.applicationReference}</span>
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
