import type { Metadata } from 'next'
import NotificationsPage from '@/components/notifications'

export const metadata: Metadata = {
  title: 'Notifications | eCitizen',
  description: 'Government of Kenya services simplified',
}

export default function Notifications() {
  
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* Page title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-foreground/20 pb-4 mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight ">
            Notifications
          </h1>
        </div>
       <NotificationsPage />
    </div>
  );
}
