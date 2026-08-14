import type { Metadata } from 'next'
import  ApplicationDetailPage from '@/components/application-details'

export const metadata: Metadata = {
  title: 'Recent Applications | eCitizen',
  description: 'Government of Kenya services simplified',
}

export default function RecentApplicationPage() {
   
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      
        <ApplicationDetailPage />

    </div>
  );
}
