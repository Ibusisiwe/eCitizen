import type { Metadata } from "next"
import NotificationsPage from "@/components/notifications"

export const metadata: Metadata = {
  title: "Notifications | eCitizen",
  description: "Government of Kenya services simplified",
}

export default function Notifications() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* Page title */}
      <div className="border-foreground/20 mb-6 flex flex-col border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Notifications</h1>
      </div>
      <NotificationsPage />
    </div>
  )
}
