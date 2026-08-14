'use client';

import { useState, KeyboardEvent, ChangeEvent, useActionState } from 'react';
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/auth/button'
import Link from "next/link"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/auth/field'
import { Input } from '@/components/ui/auth/input'
import { handlePassUpdate } from "@/actions/auth"

interface ResetPasswordFormProps extends React.ComponentProps<"form"> {
  token?: string
}

export function ResetPasswordForm({
  className,
  token = '',
  ...props
}: ResetPasswordFormProps) {
  // const { handleSignUp } = authActions()
  const [resetPasswordState, resetPasswordAction] = useActionState(handlePassUpdate, null)

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');


  const handlePassPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData('text');
    // Prohibit spaces and control characters
    if (/[\s\u200B-\u200D\u2060]/.test(text) || /[\x00-\x1F]/.test(text)) {
      e.preventDefault();
    }
  };
 

  const validatePassword = (pwd: string) => {
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters';
    }
    if (!/[a-z]/.test(pwd)) {
      return 'Password must include lowercase letter';
    }
    if (!/[A-Z]/.test(pwd)) {
      return 'Password must include uppercase letter';
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Password must include a number';
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) {
      return 'Password must include a special character';
    }
    return null; // ✅ Valid
  };

  const handlePassKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Allow navigation and shortcuts
    const allowed = ['Backspace', 'Delete', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (allowed.includes(e.key)) return;
    
    if ((e.ctrlKey || e.metaKey) && ['a', 'z', 'y'].includes(e.key.toLowerCase())) return;

    // Prohibit: Space, Tab, Enter, Escape
    if ([' ', 'Tab', 'Enter', 'Escape'].includes(e.key)) {
      e.preventDefault();
    }
  };
  
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordError(''); // Clear error when typing
  };

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
    setPasswordError(''); // Clear error when typing
  };

  // ✅ Check password match before submitting
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    // Check if passwords match
    if (password !== confirmPassword) {
      e.preventDefault(); // Stop form submission
      setPasswordError('Passwords do not match');
      return;
    }

    const validationError = validatePassword(password);
    if (validationError) {
      e.preventDefault();
      setPasswordError(validationError);
      return;
    }
    
    // If they match, form will submit normally via action
  };
  
  return (
    <form action={resetPasswordAction} onSubmit={handleSubmit} className={cn("flex flex-col gap-6", className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Change your password</h1>
        </div>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input id="password" name="password" type="password" required 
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
          <Input id="confirm-password" name="confirmPassword" type="password" required 
           onChange={handleConfirmPasswordChange}
          onKeyDown={handlePassKeyDown}
          onPaste={handlePassPaste}
          />
          <input type="hidden" name="token" value={token} />
          {/* ✅ Show password mismatch error */}
          {passwordError && (
            <p className="text-sm text-red-500 mt-1">{passwordError}</p>
          )}
          <FieldDescription>Please confirm your password.</FieldDescription>
        </Field>
        {resetPasswordState?.error && (
            <p className="text-sm text-red-500 mt-1">{resetPasswordState.error}</p>
          )}
        <Field>
          <Button type="submit">Change Password</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
