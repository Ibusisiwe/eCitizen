'use client'

// /components/verify-form.tsx
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/auth/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/auth/field"
import { Input } from "@/components/ui/auth/input"
import Link from "next/link"
import { handleResend, handleVerify } from "@/actions/auth"
import { useActionState, SubmitEvent, useRef, startTransition } from 'react'


interface VerifyFormProps extends React.ComponentProps<"form"> {
  email?: string
}

export function VerifyForm({
  className,
  email = '',
  ...props
}: VerifyFormProps) {
    // const { handleResend, handleVerify } = authActions()
    const [verifyState, verifyAction] = useActionState(handleVerify, null)
  
  // State for resend form
  const [resendState, resendAction] = useActionState(handleResend, null)
  const formRef = useRef<HTMLFormElement>(null)
  
  // ✅ Prevent default form submission
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault(); // ✅ This prevents the error
    
    // Get form data and submit manually
    const form = e.currentTarget;
    const formData = new FormData(form);
    startTransition(() => {
        verifyAction(formData);
      })
  };

//   // ✅ Create a wrapped action for resend
//   const handleResendWithEmail = async (formData: FormData) => {
//     // Only send email, not verification code
//     const emailValue = formData.get('email') as string
//     const resendFormData = new FormData()
//     resendFormData.append('email', emailValue)
//     startTransition(() => {
//         resendAction(resendFormData)
//       })
//   }

  // ✅ Manual handler with startTransition
  const handleResendClick = () => {
    if (formRef.current) {
      const formData = new FormData(formRef.current)
      formData.delete('verificationCode')
      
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
          <p className="text-sm text-balance text-muted-foreground">
            Enter the code sent to {email}
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Verification code</FieldLabel>
          <Input id="verificationCode" name="verificationCode" type="text" placeholder="Verification code" required />
        </Field>
        <input type="hidden" name="email" value={email} />
        {verifyState?.error && (
            <p className="text-sm text-red-500 mt-1">{verifyState.error}</p>
          )}
        <Field>
          <Button type="submit">Verify Email</Button>
        </Field>
      </FieldGroup>
      
        <Field>
            <input type="hidden" name="email" value={email} />
            <Button type="button" onClick={handleResendClick} className="underline underline-offset-4" variant="ghost">
              Resend verification code
            </Button>
            {resendState?.message && (
            <p className="text-sm text-green-500 mt-2">{resendState.message}</p>
          )}
          {resendState?.error && (
            <p className="text-sm text-red-500 mt-2">{resendState.error}</p>
          )}
        </Field>
        </form>
  )
}
