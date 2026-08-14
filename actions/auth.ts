'use server'

import { auth } from '@/lib/auth/server';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db'



// Define the state type
type ActionState = {
  error?: string
  message?: string
} | null


// export async function authActions() {

  export async function  handleSignUp(
    _state: ActionState,
  formData: FormData
) {
    
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const name = `${firstName} ${lastName}`.trim()
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const phone = formData.get('phoneNumber') as string
    const govId = formData.get('idNumber') as string
    
    const { error } = await auth.signUp.email({
        email,
        name,
        password,
    })

  if (error) {
    return { error: error.message || 'Failed to create account' };
  }
  const [results]= await db`
        SELECT id FROM neon_auth.user 
        WHERE email = ${email}
      `
      if (!results) {
         return { error: 'Error fetching data from db' };
      }
      const userId = results.id

  const [result] = await db`
  INSERT INTO user_info (
  user_id,
  phone,
  government_id
  ) VALUES (
   ${userId},
   ${phone},
   ${govId}
  )
  `

  return (
    redirect(`/auth/verify?email=${encodeURIComponent(email)}`)
  )
  }

  export async function handleSignIn(
    _state: ActionState,
  formData: FormData
) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // 1️⃣ First, try to sign in
  const { error: signInError } = await auth.signIn.email({
    email,
    password,
  });

  // ✅ 2️⃣ Handle all sign-in errors
  if (signInError) {
    // Handle invalid credentials
    if (signInError.message === 'Invalid email or password') {
      return { error: signInError.message || 'Failed to sign in. Try again.' };
    }

    // Handle unverified email
    if (signInError.message === 'Email verification required') {
      const { error: verificationError } = await auth.sendVerificationEmail({
        email,
        callbackURL: `${baseUrl}/auth/verify`,
      });

      if (verificationError) {
        return { 
          error: verificationError.message || 'Failed to resend verification code' 
        };
      }

      // Redirect to verification page
      redirect(`/auth/verify?email=${encodeURIComponent(email)}`);
    }

    // Handle any other errors
    return { error: signInError.message || 'Failed to sign in. Try again.' };
  }

  // 5️⃣ If email is verified, redirect to dashboard
  redirect('/dashboard');
  }

  // [!code ++]
  export async function handleVerify(
    _state: ActionState,
  formData: FormData
) {
    const { error } = await auth.emailOtp.verifyEmail({
        email: formData.get('email') as string,
        otp: formData.get('verificationCode') as string,
    });

    if (error) {
        return { error: error.message || 'Failed to verify email' };
    }

    return (
    redirect('/dashboard')
    )
  
  }

  export async function handleResend(
    _state: ActionState,
  formData: FormData
) {
    const email = formData.get('email') as string;

  if (!email) {
    return { error: 'Email is required' };
  }

    // const { error } = await auth.sendVerificationEmail({
    //   email,
    //   callbackURL: window.location.origin + '/',
    // });

    // if (error) {
    //     return { error: error.message || 'Failed to resend verification code' };
    // } else {
    //     return { message: 'Verification email has been resent to your email'}
    // }

    try {
    // ✅ Use environment variable instead of window
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    
    const { error } = await auth.sendVerificationEmail({
      email,
      callbackURL: `${baseUrl}/auth/verify`,
    });

    if (error) {
      return { error: error.message || 'Failed to resend verification code' };
    }

    return { message: 'Verification email has been resent to your email' };
  } catch (error) {
    return { error: 'Failed to resend verification code' };
  }

};

  export async function handleSignOut() {
    await auth.signOut()

    return (
    redirect('/')
    )
  }

   export async function handleForgotPassword(
    _state: ActionState,
  formData: FormData
) {
  const email = formData.get('email') as string
    const { error } = await auth.requestPasswordReset({
 email,
 redirectTo: '/auth/reset/reset-password'
  // redirectTo: `/auth/reset/reset-password?email=${encodeURIComponent(email)}`
})

if (error) {
    return { error: error.message || 'Failed to send password reset email' };
  }
    return { message: 'Click the password reset link that has been sent to your email' };

  }

  export async function handlePassUpdate(
    _state: ActionState,
  formData: FormData
) {
    const token = formData.get('token') as string;
    const password = formData.get('password') as string;

    
    const { error } = await auth.resetPassword({
        newPassword: password,
        token,
    })

  if (error) {
    return { error: error.message || 'Failed to change password' };
  }

  return (
    redirect('/auth/login?reset=success')
  )
  }




//   return {
//     handleSignUp,
//     handleSignIn,
//     handleVerify,
//     handleResend,
//     handleSignOut,
//   }
// }