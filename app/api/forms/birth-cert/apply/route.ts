// app/api/birth-cert/apply/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { fullBirthCertificateSchema } from '@/lib/schemas/birth.certificate.schema'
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
    const validatedData = fullBirthCertificateSchema.parse(body)
    
    // Here you would:
    // 1. Save to database
    // 2. Send confirmation email
    
    // Generate application ID
    const applicationId = `BCAS-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`
    
const [result] = await db`
      INSERT INTO birth_certificate_applications (
        user_id,
        child_first_name,
        child_middle_name,
        child_last_name,
        child_gender,
        notification_number,
        child_date_of_birth,
        child_place_of_birth,
        parent_first_name,
        parent_middle_name,
        parent_last_name,
        parent_gender,
        parent_phone,
        parent_date_of_birth,
        parent_id_number,
        parent_address,
        application_reference,
        status,
        created_at
      ) VALUES (
        ${session.data.user.id}, -- Replace with actual user_id from session
        ${validatedData.firstNameChild},
        ${validatedData.middleNameChild || null},
        ${validatedData.lastNameChild},
        ${validatedData.genderChild},
        ${validatedData.notificationNumber},
        ${validatedData.dateOfBirthChild},
        ${JSON.stringify(validatedData.placeOfBirth)},
        ${validatedData.firstNameParent},
        ${validatedData.middleNameParent || null},
        ${validatedData.lastNameParent},
        ${validatedData.genderParent},
        ${validatedData.phone},
        ${validatedData.dateOfBirthParent},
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
        'birth_certificate',   // Changed from 'toxicology' to match the form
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