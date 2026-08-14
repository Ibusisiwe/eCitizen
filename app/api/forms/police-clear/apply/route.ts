// app/api/police-clear/apply/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { fullPoliceClearanceSchema } from '@/lib/schemas/police.clear.schema'
import { db } from '@/lib/db'
import { auth } from '@/lib/auth/server';
import { notificationService } from '@/lib/services/notification.service'


export async function POST(request: NextRequest) {
  try {

     const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    // Validate the full form data
    const validatedData = fullPoliceClearanceSchema.parse(body)
    
    // Here you would:
    // 1. Save to database
    // 2. Send confirmation email
    
    // Generate application ID
    const applicationId = `PCAS-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`

    const [result] = await db`
      INSERT INTO police_clearance_applications (
        user_id,
        first_name,
        middle_name,
        last_name,
        gender,
        phone,
        date_of_birth,
        id_number,
        address,
        application_reference,
        status,
        created_at
      ) VALUES (
        ${session.data.user.id},
        ${validatedData.firstName},
        ${validatedData.middleName || null},
        ${validatedData.lastName},
        ${validatedData.gender},
        ${validatedData.phone},
        ${validatedData.dateOfBirth},
        ${validatedData.idNumber},
        ${JSON.stringify(validatedData.address)},
        ${applicationId},
        'pending',
        NOW()
      )
      RETURNING *
    `
    
    if (!result) {
          throw new Error('Failed to create application')
        }
    
        await notificationService.notifyApplicationSubmitted(
            session.data.user.id,  // Fix: Use session.data.user.id
            'police_clearance',   // Changed from 'toxicology' to match the form
            result.id,
        )
    
    
    return NextResponse.json({
      success: true,
      applicationId,
      message: 'Application submitted successfully',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        errors: error.issues,
      }, { status: 400 })
    }
    
    return NextResponse.json({
      success: false,
      message: 'Internal server error',
    }, { status: 500 })
  }
}