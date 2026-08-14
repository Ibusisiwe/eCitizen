"use client"

import Link from "next/link"
import { startTransition, SubmitEvent, useActionState, useRef } from "react"
import { handleResend, handleVerify } from "@/actions/auth"
import { Button } from "@/components/ui/auth/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/auth/field"
import { Input } from "@/components/ui/auth/input"
import { cn } from "@/lib/utils"

interface VerifyFormProps extends React.ComponentProps<"form"> {
  email?: string
}

export function VerifyForm({ className, email = "", ...props }: VerifyFormProps) {
  const [verifyState, verifyAction] = useActionState(handleVerify, null)

  // State for resend form
  const [resendState, resendAction] = useActionState(handleResend, null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Get form data and submit manually
    const form = e.currentTarget
    const formData = new FormData(form)
    startTransition(() => {
      verifyAction(formData)
    })
  }

  const handleResendClick = () => {
    if (formRef.current) {
      const formData = new FormData(formRef.current)
      formData.delete("verificationCode")

      startTransition(() => {
        resendAction(formData)
      })
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Verify your email</h1>
          <p className="text-muted-foreground text-sm text-balance">Enter the code sent to {email}</p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Verification code</FieldLabel>
          <Input id="verificationCode" name="verificationCode" type="text" placeholder="Verification code" required />
        </Field>
        <input type="hidden" name="email" value={email} />
        {verifyState?.error && <p className="mt-1 text-sm text-red-500">{verifyState.error}</p>}
        <Field>
          <Button type="submit">Verify Email</Button>
        </Field>
      </FieldGroup>

      <Field>
        <input type="hidden" name="email" value={email} />
        <Button type="button" onClick={handleResendClick} className="underline underline-offset-4" variant="ghost">
          Resend verification code
        </Button>
        {resendState?.message && <p className="mt-2 text-sm text-green-500">{resendState.message}</p>}
        {resendState?.error && <p className="mt-2 text-sm text-red-500">{resendState.error}</p>}
      </Field>
    </form>
  )
}
