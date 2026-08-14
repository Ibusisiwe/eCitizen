import type { Metadata } from 'next'
import ApplicationsPage from '@/components/recent-applications'

export const metadata: Metadata = {
  title: 'Recent Applications | eCitizen',
  description: 'Government of Kenya services simplified',
}

export default function RecentApplications() {
   

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* Page title and utility bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-foreground/20 pb-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight ">
            Recent Applications
          </h1>
        </div>
        <ApplicationsPage />
       
    </div>
  );
}
