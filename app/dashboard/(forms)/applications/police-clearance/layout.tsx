// app/(forms)/passport/layout.tsx
import { ReactNode } from 'react'
import { FormProgress } from './components/FormProgress'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Police Clearance Certificate Application | eCitizen',
  description: 'Government of Kenya services simplified',
}

export default function PoliceClearanceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-card/50">
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-card-foreground/90">
            Police Clearance Certificate Application
          </h1>
          <p className="text-card-foreground/60">
            Department of Criminal Investigations
          </p>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <FormProgress />
          <div className="mt-8 bg-background rounded-lg shadow-sm border p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}