import type { Metadata } from "next"
import ApplicationsPage from "@/components/recent-applications"

export const metadata: Metadata = {
  title: "Recent Applications | eCitizen",
  description: "Government of Kenya services simplified",
}

export default function RecentApplications() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* Page title and utility bar */}
      <div className="border-foreground/20 mb-6 flex flex-col border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Recent Applications</h1>
      </div>
      <ApplicationsPage />
    </div>
  )
}
