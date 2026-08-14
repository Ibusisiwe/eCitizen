// app/api/auth/logout/route.ts
import { auth } from '@/lib/auth/server'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    await auth.signOut()
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    await auth.signOut()
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_APP_URL))
  } catch (error) {
    return NextResponse.redirect(
      new URL('/auth/login?error=logout-failed', process.env.NEXT_PUBLIC_APP_URL)
    )
  }
}