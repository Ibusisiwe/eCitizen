// app/api/user/profile/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/server';
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Get the authenticated user from session
    const session = await auth.getSession()
    
    if (!session?.data?.user) {
      return NextResponse.json({ 
        success: false, 
        message: 'Unauthorized' 
      }, { status: 401 })
    }

    // Query the database using the session email
    const [user] = await db`
      SELECT 
        phone,
        government_id
      FROM user_info 
      WHERE user_id = ${session.data.user.id}
    `

    if (!user) {
      return NextResponse.json({ 
        success: false, 
        message: 'User not found' 
      }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      user: {
        phone: user.phone,
        governmentId: user.government_id,
      }
    })
  } catch (error) {
    console.error('Error fetching user profile:', error)
    return NextResponse.json({ 
      success: false, 
      message: 'Internal server error' 
    }, { status: 500 })
  }
}