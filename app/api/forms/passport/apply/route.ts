// app/api/passport/apply/route.ts
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { db } from "@/lib/db"
import { fullPassportSchema } from "@/lib/schemas/passport.schema"
import { notificationService } from "@/lib/services/notification.service"

export async function POST(request: NextRequest) {
  try {
    const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()


    const validatedData = fullPassportSchema.parse(body)
    
    const applicationId = `PAS-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`

    // Insert into database
    const [result] = await db`
      INSERT INTO passport_applications (
        user_id,
        first_name,
        middle_name,
        last_name,
        gender,
        date_of_birth,
        id_number,
        place_of_birth,
        email,
        confirm_email,
        phone,
        address,
        mailing_address_same,
        mailing_address,
        passport_type,
        has_previous_passport,
        previous_passport_number,
        travel_plans,
        emergency_contact,
        application_reference,
        status,
        created_at
      ) VALUES (
        ${session.data.user.id},
        ${validatedData.firstName},
        ${validatedData.middleName || null},
        ${validatedData.lastName},
        ${validatedData.gender},
        ${validatedData.dateOfBirth},
        ${validatedData.idNumber},
        ${JSON.stringify(validatedData.placeOfBirth)},
        ${validatedData.email},
        ${validatedData.confirmEmail},
        ${validatedData.phone},
        ${JSON.stringify(validatedData.address)},
        ${validatedData.mailingAddressSame},
        ${validatedData.mailingAddress ? JSON.stringify(validatedData.mailingAddress) : null},
        ${validatedData.passportType},
        ${validatedData.hasPreviousPassport},
        ${validatedData.previousPassportNumber || null},
        ${JSON.stringify(validatedData.travelPlans)},
        ${JSON.stringify(validatedData.emergencyContact)},
        ${applicationId},
        'pending',
        NOW()
      )
      RETURNING *
    `

    if (!result) {
      throw new Error("Failed to create application")
    }

    await notificationService.notifyApplicationSubmitted(session.data.user.id, "passport", result.id)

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
