// app/api/user/applications/[type]/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth/server';
import { userApplicationsService } from '@/lib/services/user-applications.service'
import { ApplicationType } from '@/lib/types/applications'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ type: string; id: string }> }
) {
  // { params }: { params: Promise<{ type: ApplicationType; id: string }> }
  try {
    // Await the params to unwrap them
    const { type, id } = await params;
    
    const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json({ 
        success: false, 
        message: 'Unauthorized' 
      }, { status: 401 })
    }

    const application = await userApplicationsService.getApplicationById(
      session.data.user.id,
      id,
      type as ApplicationType
    )

    if (!application) {
      return NextResponse.json({
        success: false,
        message: 'Application not found'
      }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      application
    })
  } catch (error) {
    console.error('Error fetching application:', error)
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch application details'
    }, { status: 500 })
  }
}