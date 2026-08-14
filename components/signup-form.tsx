"use client"

import Link from "next/link"
import { ChangeEvent, KeyboardEvent, useActionState, useState } from "react"
import { handleSignUp } from "@/actions/auth"
import { Button } from "@/components/ui/auth/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/auth/field"
import { Input } from "@/components/ui/auth/input"
import { cn } from "@/lib/utils"

export function SignupForm({ className, ...props }: React.ComponentProps<"form">) {
  // const { handleSignUp } = authActions()
  const [signUpState, signUpAction] = useActionState(handleSignUp, null)

  const [phoneNumber, setPhoneNumber] = useState("")
  const [error, setError] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordError, setPasswordError] = useState("")

  const handleNumberKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Only allow number keys, backspace, delete, tab, etc.
    const allowedKeys = ["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", "Home", "End"]
    if (!allowedKeys.includes(e.key) && !/^[0-9]$/.test(e.key)) {
      e.preventDefault()
    }
    // Block if max length reached (9 digits)
    const currentValue = e.currentTarget.value
    if (currentValue.length >= 9 && e.key.length === 1 && /^[0-9]$/.test(e.key)) {
      e.preventDefault()
      return
    }
  }

  const handleNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    // Only allow digits
    const value = e.target.value.replace(/\D/g, "").slice(0, 9)
    setPhoneNumber(value)
  }

  const handlePassKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Allow navigation and shortcuts
    const allowed = ["Backspace", "Delete", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"]
    if (allowed.includes(e.key)) return

    if ((e.ctrlKey || e.metaKey) && ["a", "z", "y"].includes(e.key.toLowerCase())) return

    // Prohibit: Space, Tab, Enter, Escape
    if ([" ", "Tab", "Enter", "Escape"].includes(e.key)) {
      e.preventDefault()
    }
  }

  const handlePassPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text")
    // Prohibit spaces and control characters
    if (/[\s\u200B-\u200D\u2060]/.test(text) || /[\x00-\x1F]/.test(text)) {
      e.preventDefault()
    }
  }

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

  const handleNameKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Allow shortcuts
    if ((e.ctrlKey || e.metaKey) && ["a", "c", "v", "x", "z", "y"].includes(e.key.toLowerCase())) {
      return
    }

    // Allow navigation
    const navKeys = ["Backspace", "Delete", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "Tab"]
    if (navKeys.includes(e.key)) {
      return
    }

    // Prohibit space
    if (e.key === " ") {
      e.preventDefault()
      setError("Spaces not allowed")
      setTimeout(() => setError(""), 3000)
      return
    }

    // Allow only alphabets
    if (e.key.length === 1) {
      if (!(e.key >= "a" && e.key <= "z") && !(e.key >= "A" && e.key <= "Z")) {
        e.preventDefault()
        setError("Only letters allowed")
        setTimeout(() => setError(""), 3000)
        return
      }
    }
  }

  const handleNamePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text")

    // Allow only alphabets (no numbers, no spaces)
    if (!/^[a-zA-Z]+$/.test(pasted)) {
      e.preventDefault()
      setError("Only letters allowed")
      setTimeout(() => setError(""), 3000)
      return
    }
  }

  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Additional safety: filter out any non-alphabetic characters
    const cleaned = value.replace(/[^a-zA-Z]/g, "")
    setFirstName(cleaned)
    setError("")
  }

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Additional safety: filter out any non-alphabetic characters
    const cleaned = value.replace(/[^a-zA-Z]/g, "")
    setLastName(cleaned)
    setError("")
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
    return null
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    setPasswordError("") // Clear error when typing
  }

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value)
    setPasswordError("") // Clear error when typing
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    // Check if passwords match
    if (password !== confirmPassword) {
      e.preventDefault() // Stop form submission
      setPasswordError("Passwords do not match")
      return
    }

    const validationError = validatePassword(password)
    if (validationError) {
      e.preventDefault()
      setPasswordError(validationError)
      return
    }

    // If they match, form will submit normally via action
  }

  return (
    <form action={signUpAction} onSubmit={handleSubmit} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-muted-foreground text-sm text-balance">Fill in the form below to create your account</p>
        </div>
        <Field>
          {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          <FieldLabel htmlFor="name">First Name</FieldLabel>
          <Input
            id="name"
            type="text"
            name="firstName"
            placeholder="John"
            required
            value={firstName}
            onChange={handleFirstNameChange}
            onKeyDown={handleNameKeyDown}
            onPaste={handleNamePaste}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="name">Last Name</FieldLabel>
          <Input
            id="name"
            type="text"
            name="lastName"
            placeholder="Mvanzu"
            required
            value={lastName}
            onChange={handleLastNameChange}
            onKeyDown={handleNameKeyDown}
            onPaste={handleNamePaste}
          />
        </Field>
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
          <FieldDescription>
            We&apos;ll use this to contact you. We will not share your email with anyone else.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="idNumber">ID Number</FieldLabel>
          <Input
            id="idNumber"
            name="idNumber"
            type="number"
            required
            onKeyDown={handleNumberKeyDown}
            onPaste={(e) => e.preventDefault()}
          />
          <FieldDescription>Enter your valid national ID number.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            required
            value={phoneNumber}
            onChange={handleNumberChange}
            onKeyDown={handleNumberKeyDown}
            placeholder="712345678"
            inputMode="numeric"
          />
          <FieldDescription>Country code +254 is pre-filled.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            name="password"
            type="password"
            required
            onChange={handlePasswordChange}
            onKeyDown={handlePassKeyDown}
            onPaste={handlePassPaste}
          />
          <FieldDescription>
            Must be at least 8 characters and include uppercase, lowercase, number, and special character.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <Input
            id="confirm-password"
            name="confirmPassword"
            type="password"
            required
            onChange={handleConfirmPasswordChange}
            onKeyDown={handlePassKeyDown}
            onPaste={handlePassPaste}
          />
          {/* ✅ Show password mismatch error */}
          {passwordError && <p className="mt-1 text-sm text-red-500">{passwordError}</p>}
          <FieldDescription>Please confirm your password.</FieldDescription>
        </Field>
        {signUpState?.error && <p className="mt-1 text-sm text-red-500">{signUpState.error}</p>}
        <Field>
          <Button type="submit">Create Account</Button>
        </Field>
        <Field>
          <FieldDescription className="px-6 text-center">
            Already have an account? <Link href="/auth/login">Sign in</Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  )
}
