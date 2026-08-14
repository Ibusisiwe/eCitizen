// lib/schemas/toxicology.schema.ts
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
  idNumber: z.string().regex(/^\d{6,9}$/, "ID number must be a number with at least 6 digits no more than 9 digits"),
  phone: z.string().regex(/^\d{9}$/, "Phone must be nine digits"),
  address: z.object({
    town: z.string().min(2, "Town is required"),
    constituency: z.string().min(2, "Constituency is required"),
    county: z.string().min(2, "County is required"),
  }),
})

export const sampleDetailsSchemaBase = z.object({
  sample: z
    .enum([
      "",
      "Blood",
      "Urine",
      "Gastric lavage",
      "Stomach",
      "Liver",
      "Kidney",
      "Injection site muscle",
      "Muscle",
      "Crop",
      "Viterus humor",
      "Bile",
    ])
    .describe("Please select the sample"),
  test: z.enum(["", "Clinical", "Alcohol", "Drugs"]).describe("Please select the test"),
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

export const sampleDetailsSchema = sampleDetailsSchemaBase.superRefine((data, ctx) => {
  if (
    ![
      "Blood",
      "Urine",
      "Gastric lavage",
      "Stomach",
      "Liver",
      "Kidney",
      "Injection site muscle",
      "Muscle",
      "Crop",
      "Viterus humor",
      "Bile",
    ].includes(data.sample)
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the sample",
      path: ["gender"],
    })
  }
  if (!["Clinical", "Alcohol", "Drugs"].includes(data.test)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the test",
      path: ["gender"],
    })
  }
})

export const fullToxicologySchemaBase = z.object({
  ...personalInfoSchemaBase.shape,
  ...sampleDetailsSchemaBase.shape,
})

export const fullToxicologySchema = fullToxicologySchemaBase.superRefine((data, ctx) => {
  const address = data.address
  if (!address.town) {
    ctx.addIssue({
      code: "custom",
      message: "Town is required",
      path: ["address"],
    })
  }

  if (
    ![
      "Blood",
      "Urine",
      "Gastric lavage",
      "Stomach",
      "Liver",
      "Kidney",
      "Injection site muscle",
      "Muscle",
      "Crop",
      "Viterus humor",
      "Bile",
    ].includes(data.sample)
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the sample",
      path: ["gender"],
    })
  }
  if (!["Clinical", "Alcohol", "Drugs"].includes(data.test)) {
    ctx.addIssue({
      code: "custom",
      message: "Please select the test",
      path: ["gender"],
    })
  }
})

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type SampleDetails = z.infer<typeof sampleDetailsSchema>
export type FullToxicologyData = z.infer<typeof fullToxicologySchema>

// For zodResolver - use the base schemas
export const personalInfoSchemaForForm = personalInfoSchemaBase
export const sampleDetailsSchemaForForm = sampleDetailsSchemaBase
export const fullToxicologySchemaForForm = fullToxicologySchemaBase
