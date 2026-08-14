// app/api/user/applications/route.ts
import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth/server"
import { userApplicationsService } from "@/lib/services/user-applications.service"

export async function GET(request: NextRequest) {
  try {
    const session = await auth.getSession()
    if (!session?.data?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      )
    }

    const applications = await userApplicationsService.getAllUserApplications(session.data.user.id)

    return NextResponse.json({
      success: true,
      applications,
      count: applications.length,
    })
  } catch (error) {
    console.error("Error fetching applications:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch applications",
      },
      { status: 500 }
    )
  }
}
