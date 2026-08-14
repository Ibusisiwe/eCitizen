// lib/schemas/birth.certificate.schema.ts
import { z } from "zod"

export const childInfoSchemaBase = z.object({
  firstNameChild: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),
  middleNameChild: z.string().optional(),
  lastNameChild: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),
  genderChild: z.enum(["", "Male", "Female"]).describe("Please select the gender"),
  notificationNumber: z.string(),
  dateOfBirthChild: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  placeOfBirth: z.object({
    town: z.string().min(2, "Town is required"),
    constituency: z.string().min(2, "Constituency is required"),
    county: z.string().min(2, "County is required"),
  }),
})

export const parentDetailsSchemaBase = z.object({
  firstNameParent: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be less than 50 characters"),
  middleNameParent: z.string().optional(),
  lastNameParent: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be less than 50 characters"),
  genderParent: z.enum(["", "Male", "Female"]).describe("Please select your gender"),
  phone: z.string().regex(/^\d{9}$/, "Phone must be nine digits"),
  dateOfBirthParent: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  idNumber: z.string().regex(/^\d{6,9}$/, "ID number must be a number with at least 6 digits no more than 9 digits"),
  address: z.object({
    town: z.string().min(2, "Town is required"),
    constituency: z.string().min(2, "Constituency is required"),
    county: z.string().min(2, "County is required"),
  }),
})

export const childInfoSchema = childInfoSchemaBase.superRefine((data, ctx) => {
  const gender = data.genderChild

  if (!["Male", "Female"].includes(gender)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the gender",
      path: ["genderChild"],
    })
  }
})

export const parentDetailsSchema = parentDetailsSchemaBase.superRefine((data, ctx) => {
  const gender = data.genderParent
  if (!["Male", "Female"].includes(gender)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select your gender",
      path: ["genderParent"],
    })
  }
})

export const fullBirthCertificateSchemaBase = z.object({
  ...childInfoSchemaBase.shape,
  ...parentDetailsSchemaBase.shape,
})


export const fullBirthCertificateSchema = fullBirthCertificateSchemaBase.superRefine((data, ctx) => {
  if (!["Male", "Female"].includes(data.genderChild)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the gender",
      path: ["genderChild"],
    })
  }

  if (!["Male", "Female"].includes(data.genderParent)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select your gender",
      path: ["genderParent"],
    })
  }
})

export type ChildInfo = z.infer<typeof childInfoSchema>
export type ParentDetails = z.infer<typeof parentDetailsSchema>
export type FullBirthCertificateData = z.infer<typeof fullBirthCertificateSchema>

export const childInfoSchemaForForm = childInfoSchemaBase
export const parentDetailsSchemaForForm = parentDetailsSchemaBase
export const fullBirthCertificateSchemaForForm = fullBirthCertificateSchemaBase
