import type { Metadata } from 'next'
import { ProfileInfo } from '@/components/profile-info'

export const metadata: Metadata = {
  title: 'My Profile | eCitizen',
  description: 'Government of Kenya services simplified',
}

export default function Profile() {

  return (
    <div className="flex-1 p-4">
      {/* Page title */}
      <div className="border-b border-foreground/20 pb-4 mb-6">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          My Profile
        </h1>
      </div>
        <ProfileInfo />
    </div>
  );
}
