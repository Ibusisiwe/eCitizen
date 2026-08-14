'use client'

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/auth/button"
import Link from "next/link"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/auth/field"
import { Input } from "@/components/ui/auth/input"
import { handleSignIn } from "@/actions/auth"
import { useActionState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const searchParams = useSearchParams();
  const resetSuccess = searchParams.get('reset') === 'success';
  // const { handleSignIn } = authActions()
    const [signInState, signInAction] = useActionState(handleSignIn, null)
  return (
    <form action={signInAction} className={cn("flex flex-col gap-6", className)} {...props}>
      {resetSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
          Your password has been reset successfully! You can now log in.
        </div>
      )}
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input id="email" name="email" type="email" placeholder="m@example.com" required />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="/auth/reset"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input id="password" name="password" type="password" required />
        </Field>
        {signInState?.error && (
            <p className="text-sm text-red-500 mt-1">{signInState.error}</p>
          )}
        <Field>
          <Button type="submit">Login</Button>
        </Field>
        <Field>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="underline underline-offset-4">
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}

export function LoginContent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  )
}