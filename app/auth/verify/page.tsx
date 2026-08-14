// /auth/verify/page.tsx
import type { Metadata } from 'next'
import { VerifyForm } from "@/components/verify-form"
import EcitizenIcon from "@/components/ui/shared/icons/ecitizen-icon"
import Link from "next/link"


export const metadata: Metadata = {
  title: 'Verify Email | eCitizen',
  description: 'Government of Kenya services simplified',
}

interface VerifyPageProps {
  searchParams: Promise<{ email?: string }>  // ✅ Note: Promise type
}

export default async function VerifyPage({
  searchParams,
}: VerifyPageProps) {

    // const email = searchParams.email || ''
    const params = await searchParams  // ✅ Await the promise
  const email = params.email || ''
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-white text-primary-foreground">
              <EcitizenIcon />
            </div>
            eCitizen
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <VerifyForm email={email} />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <img
          src="/images/market.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}
