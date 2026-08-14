import type { Metadata } from 'next'
import { SignupForm } from '@/components/signup-form'
import EcitizenIcon from "@/components/ui/shared/icons/ecitizen-icon"
import Link from "next/link"


export const metadata: Metadata = {
  title: 'Sign up | eCitizen',
  description: 'Government of Kenya services simplified',
}
export default function SignupPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10 h-screen overflow-y-auto">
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
            <SignupForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block h-screen sticky-top-0">
        <img
          src="/images/market.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  )
}
