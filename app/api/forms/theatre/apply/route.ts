// app/api/theatre/apply/route.ts
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { db } from "@/lib/db"
import { fullTheatreSchema } from "@/lib/schemas/theatre.schema"
import { notificationService } from "@/lib/services/notification.service"

export async function POST(request: NextRequest) {
  try {
    const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()

    const validatedData = fullTheatreSchema.parse(body)

    const applicationId = `THAS-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`

    const [result] = await db`
      INSERT INTO theatre_applications (
        user_id,
        first_name,
        middle_name,
        last_name,
        id_number,
        phone,
        address,
        equipment_type,
        start_date,
        end_date,
        application_reference,
        status,
        created_at
      ) VALUES (
        ${session.data.user.id},
        ${validatedData.firstName},
        ${validatedData.middleName || null},
        ${validatedData.lastName},
        ${validatedData.idNumber},
        ${validatedData.phone},
        ${JSON.stringify(validatedData.address)},
        ${validatedData.equipmentType},
        ${validatedData.startDate},
        ${validatedData.endDate},
        ${applicationId},
        'pending',
        NOW()
      )
      RETURNING *
    `

    if (!result) {
      throw new Error("Failed to create application")
    }

    await notificationService.notifyApplicationSubmitted(session.data.user.id, "theatre_equipment", result.id)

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
