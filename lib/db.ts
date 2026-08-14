import { neon } from "@neondatabase/serverless"

function getDatabaseUrl(): string {
  const url = process.env.ECITIZEN_DATABASE_URL
  if (!url) {
    throw new Error("DATABASE_URL is not set")
  }
  return url
}

export const db = neon(getDatabaseUrl())
