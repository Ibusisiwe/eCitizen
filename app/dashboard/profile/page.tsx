import type { Metadata } from "next"
import { ProfileInfo } from "@/components/profile-info"

export const metadata: Metadata = {
  title: "My Profile | eCitizen",
  description: "Government of Kenya services simplified",
}

export default function Profile() {
  return (
    <div className="flex-1 p-4">
      {/* Page title */}
      <div className="border-foreground/20 mb-6 border-b pb-4">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">My Profile</h1>
      </div>
      <ProfileInfo />
    </div>
  )
}
