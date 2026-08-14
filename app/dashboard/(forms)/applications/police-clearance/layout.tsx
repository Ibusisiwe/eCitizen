// app/(forms)/passport/layout.tsx
import type { Metadata } from "next"
import { ReactNode } from "react"
import { FormProgress } from "./components/FormProgress"

export const metadata: Metadata = {
  title: "Police Clearance Certificate Application | eCitizen",
  description: "Government of Kenya services simplified",
}

export default function PoliceClearanceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-card/50 min-h-screen">
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-card-foreground/90 text-2xl font-bold">Police Clearance Certificate Application</h1>
          <p className="text-card-foreground/60">Department of Criminal Investigations</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-3xl">
          <FormProgress />
          <div className="bg-background mt-8 rounded-lg border p-6 shadow-sm">{children}</div>
        </div>
      </main>
    </div>
  )
}
