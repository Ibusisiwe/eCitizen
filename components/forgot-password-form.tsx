"use client"

import Link from "next/link"
import { ChangeEvent, KeyboardEvent, useActionState, useState } from "react"
import { handleForgotPassword } from "@/actions/auth"
import { Button } from "@/components/ui/auth/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/auth/field"
import { Input } from "@/components/ui/auth/input"
import { cn } from "@/lib/utils"

export function ForgotPasswordForm({ className, ...props }: React.ComponentProps<"form">) {
  const [sendPassState, sendPassAction] = useActionState(handleForgotPassword, null)

  const [error, setError] = useState("")

  const handleEmailKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Allow shortcuts
    if ((e.ctrlKey || e.metaKey) && ["a", "c", "v", "x", "z", "y"].includes(e.key.toLowerCase())) {
      return
    }

    // Allow navigation
    const navKeys = ["Backspace", "Delete", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"]
    if (navKeys.includes(e.key)) {
      return
    }

    // Prohibit space
    if (e.key === " ") {
      e.preventDefault()
      return
    }

    // Prohibit uppercase letters (A-Z)
    if (e.key.length === 1 && e.key >= "A" && e.key <= "Z") {
      e.preventDefault()
      return
    }

    // Allow @ only once - use current value from the input
    if (e.key === "@") {
      const currentValue = e.currentTarget.value
      if (currentValue.includes("@")) {
        e.preventDefault()
        return
      }
    }

    // Prohibit special characters not allowed in email
    const prohibited = ["(", ")", "<", ">", "[", "]", "{", "}", ";", ":", ",", "\\", "|", "`"]
    if (prohibited.includes(e.key)) {
      e.preventDefault()
      return
    }
  }

  const handleEmailPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text")

    // Check for prohibited characters
    const prohibited = /[\s()<>[\]{};:,\\|`]/.test(pasted)
    if (prohibited) {
      e.preventDefault()
      setError("Invalid characters pasted")
      setTimeout(() => setError(""), 3000)
      return
    }

    // Check for uppercase letters
    if (/[A-Z]/.test(pasted)) {
      e.preventDefault()
      setError("Uppercase letters not allowed")
      setTimeout(() => setError(""), 3000)
      return
    }

    // Check for multiple @ symbols
    if ((pasted.match(/@/g) || []).length > 1) {
      e.preventDefault()
      setError("Only one @ allowed")
      setTimeout(() => setError(""), 3000)
      return
    }
  }

  const validatePassword = (pwd: string) => {
    if (pwd.length < 8) {
      return "Password must be at least 8 characters"
    }
    if (!/[a-z]/.test(pwd)) {
      return "Password must include lowercase letter"
    }
    if (!/[A-Z]/.test(pwd)) {
      return "Password must include uppercase letter"
    }
    if (!/[0-9]/.test(pwd)) {
      return "Password must include a number"
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) {
      return "Password must include a special character"
    }
    return null // ✅ Valid
  }

  return (
    <form action={sendPassAction} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Reset Password</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Fill in your email address where a link to reset your password will be sent
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            onKeyDown={handleEmailKeyDown}
            onPaste={handleEmailPaste}
          />
        </Field>
        {sendPassState?.message && <p className="mt-2 text-sm text-green-500">{sendPassState.message}</p>}
        {sendPassState?.error && <p className="mt-1 text-sm text-red-500">{sendPassState.error}</p>}
        <Field>
          <Button type="submit">Send Reset Link</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
