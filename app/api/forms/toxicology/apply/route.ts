// app/api/toxicology/apply/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { fullToxicologySchema } from '@/lib/schemas/toxicology.schema'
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
    const validatedData = fullToxicologySchema.parse(body)
    
    // Here you would:
    // 1. Save to database
    // 2. Send confirmation email
    
    // Generate application ID
    const applicationId = `TCAS-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`

     const [result] = await db`
      INSERT INTO toxicology_applications (
        user_id,
        first_name,
        middle_name,
        last_name,
        id_number,
        phone,
        address,
        sample_type,
        test_type,
        application_reference,
        status,
        created_at
      ) VALUES (
        ${session.data.user.id}, -- Replace with actual user_id from session
        ${validatedData.firstName},
        ${validatedData.middleName || null},
        ${validatedData.lastName},
        ${validatedData.idNumber},
        ${validatedData.phone},
        ${JSON.stringify(validatedData.address)},
        ${validatedData.sample},
        ${validatedData.test},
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
                'toxicology',   // Changed from 'toxicology' to match the form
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