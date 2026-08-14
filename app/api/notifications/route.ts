import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth/server"
import { notificationService } from "@/lib/services/notification.service"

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

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get("limit") || "50")
    const offset = parseInt(searchParams.get("offset") || "0")

    const notifications = await notificationService.getUserNotifications(session.data.user.id, limit, offset)

    return NextResponse.json({
      success: true,
      notifications,
      total: notifications.length,
    })
  } catch (error) {
    console.error("Error fetching notifications:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch notifications",
      },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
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

    const { searchParams } = new URL(request.url)
    const notificationId = searchParams.get("id")

    if (notificationId) {
      return NextResponse.json({
        success: true,
        notificationId,
      })
    }

    if (!notificationId) {
      return NextResponse.json(
        {
          success: false,
          message: "Notification not found",
        },
        { status: 404 }
      )
    }

    return NextResponse.json(
      {
        success: false,
        message: "Invalid request",
      },
      { status: 400 }
    )
  } catch (error) {
    console.error("Error updating notifications:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update notifications",
      },
      { status: 500 }
    )
  }
}
