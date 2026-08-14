import { NextResponse } from "next/server"
import { auth } from "@/lib/auth/server"

export async function POST() {
  try {
    await auth.signOut()
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Logout failed" }, { status: 500 })
  }
}
