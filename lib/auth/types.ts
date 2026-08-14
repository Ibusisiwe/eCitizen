// lib/auth/types.ts
import { authClient } from "@/lib/auth/client"

// Extract the session type from your auth client
export type Session = Awaited<ReturnType<typeof authClient.getSession>>["data"]["session"]
export type UserType = Awaited<ReturnType<typeof authClient.getSession>>["data"]["user"]
