// lib/schemas/police.clearance.schema.ts
import { z } from "zod"

const calculateAge = (birthDate: string): number => {
  return Math.floor((Date.now() - new Date(birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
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
  gender: z.enum(["", "Male", "Female"]).describe("Please select your gender"),
  phone: z.string().regex(/^\d{9}$/, "Phone must be nine digits"),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  idNumber: z.string().regex(/^\d{6,9}$/, "ID number must be a number with at least 6 digits no more than 9 digits"),
  address: z.object({
    town: z.string().min(2, "Town is required"),
    constituency: z.string().min(2, "Constituency is required"),
    county: z.string().min(2, "County is required"),
  }),
})

export const personalInfoSchema = personalInfoSchemaBase.superRefine((data, ctx) => {
  const age = calculateAge(data.dateOfBirth)
  const gender = data.gender

  if (age < 18) {
    ctx.addIssue({
      code: "custom",
      message: "Must be at least 18 years old",
      path: ["dateOfBirth"],
    })
  }

  if (!["Male", "Female"].includes(gender)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select your gender",
      path: ["gender"],
    })
  }
})

export const fullPoliceClearanceSchemaBase = z.object({
  ...personalInfoSchemaBase.shape,
})


export const fullPoliceClearanceSchema = fullPoliceClearanceSchemaBase.superRefine((data, ctx) => {
  // 1. Age validation
  const age = calculateAge(data.dateOfBirth)
  if (age < 18) {
    ctx.addIssue({
      code: "custom",
      message: "Must be at least 18 years old",
      path: ["dateOfBirth"],
    })
  }

  // Gender choice
  if (!["Male", "Female"].includes(data.gender)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select your gender",
      path: ["gender"],
    })
  }
})

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type FullPoliceClearanceData = z.infer<typeof fullPoliceClearanceSchema>

export const personalInfoSchemaForForm = personalInfoSchemaBase
export const fullPoliceClearanceSchemaForForm = fullPoliceClearanceSchemaBase
