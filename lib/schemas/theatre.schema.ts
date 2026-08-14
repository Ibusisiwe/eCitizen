// lib/schemas/theatre.schema.ts
import { z } from "zod"

const calcDuration = (startDate: string, endDate: string): number => {
  return Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (24 * 60 * 60 * 1000))
}

export const personalInfoSchemaBase = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),
  middleName: z.string().optional(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),
  idNumber: z.string().regex(/^\d{6,9}$/, "ID number must be a number with at least 6 digits no more than 9 digits"),
  phone: z.string().regex(/^\d{9}$/, "Phone must be nine digits"),
  address: z.object({
    town: z.string().min(2, "Town is required"),
    constituency: z.string().min(2, "Constituency is required"),
    county: z.string().min(2, "County is required"),
  }),
})

export const equipDetailsSchemaBase = z.object({
  equipmentType: z.enum(["Grand Piano", "Projector"]).describe("Please select the equipment"),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
})

export const personalInfoSchema = personalInfoSchemaBase.superRefine((data, ctx) => {
  const address = data.address
  if (!address.town) {
    ctx.addIssue({
      code: "custom",
      message: "Town is required",
      path: ["address"],
    })
  }
})

export const equipDetailsSchema = equipDetailsSchemaBase.superRefine((data, ctx) => {
  const borrowDura = calcDuration(data.startDate, data.endDate)

  if (borrowDura > 14) {
    ctx.addIssue({
      code: "custom",
      message: "Duration must not be more than 14 days",
      path: ["endDate"],
    })
  }
})

export const fullTheatreSchemaBase = z.object({
  ...personalInfoSchemaBase.shape,
  ...equipDetailsSchemaBase.shape,
})

export const fullTheatreSchema = fullTheatreSchemaBase.superRefine((data, ctx) => {
  const address = data.address
  if (!address.town) {
    ctx.addIssue({
      code: "custom",
      message: "Town is required",
      path: ["address"],
    })
  }
})

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type EquipDetails = z.infer<typeof equipDetailsSchema>
export type FullTheatreData = z.infer<typeof fullTheatreSchema>

export const personalInfoSchemaForForm = personalInfoSchemaBase
export const contactDetailsSchemaForForm = equipDetailsSchemaBase
export const fullTheatreSchemaForForm = fullTheatreSchemaBase
