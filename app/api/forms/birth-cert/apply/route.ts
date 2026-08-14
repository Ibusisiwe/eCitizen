// app/api/birth-cert/apply/route.ts
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { db } from "@/lib/db"
import { fullBirthCertificateSchema } from "@/lib/schemas/birth.certificate.schema"
import { notificationService } from "@/lib/services/notification.service"

export async function POST(request: NextRequest) {
  try {
    const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const validatedData = fullBirthCertificateSchema.parse(body)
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
        ${session.data.user.id}, 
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
      throw new Error("Failed to create application")
    }

    try {
      await notificationService.notifyApplicationSubmitted(session.data.user.id, "birth_certificate", applicationId)
    } catch (notifyError) {
      // Log the error but don't fail the request
      console.error('Notification failed:', notifyError)
      // You could also queue the notification for retry here
    }

    return NextResponse.json({
      success: true,
      applicationId,
      message: "Application submitted successfully",
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.issues,
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    )
  }
}
