// lib/schemas/toxicology.schema.ts
import { z } from 'zod'

// Helper function to calculate age
const calculateAge = (birthDate: string): number => {
  return Math.floor((Date.now() - new Date(birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
}

// ============================================
// BASE SCHEMAS (ZodObject - can be merged)
// ============================================

// Step 1: Personal Information - BASE
export const personalInfoSchemaBase = z.object({
  firstName: z.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  middleName: z.string().optional(),
  lastName: z.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  idNumber: z.string()
    .regex(/^\d{6,9}$/, 'ID number must be a number with at least 6 digits no more than 9 digits'),
    phone: z.string()
    .regex(/^\d{9}$/, 'Phone must be nine digits'),
  address: z.object({
    town: z.string().min(2, 'Town is required'),
    constituency: z.string().min(2, 'Constituency is required'),
    county: z.string().min(2, 'County is required'),
  }),
})

// Step 2: Sample Details - BASE
export const sampleDetailsSchemaBase = z.object({
  sample: z.enum(['', 'Blood', 'Urine', 'Gastric lavage', 'Stomach', 'Liver', 'Kidney', 'Injection site muscle', 'Muscle', 'Crop', 'Viterus humor', 'Bile'])
      .describe('Please select the sample'),
   test: z.enum(['', 'Clinical', 'Alcohol', 'Drugs'])
    .describe('Please select the test'),
})


// ============================================
// REFINED SCHEMAS (ZodEffects - with superRefine)
// ============================================

// Step 1: Personal Information - REFINED
export const personalInfoSchema = personalInfoSchemaBase.superRefine((data, ctx) => {
  const address = data.address
  if (!address.town) {
      ctx.addIssue({
        code: 'custom',
        message: 'Town is required',
        path: ['address']
      })
    }
})

// Step 2: Contact Details - REFINED
export const sampleDetailsSchema = sampleDetailsSchemaBase.superRefine((data, ctx) => {
  if (!['Blood', 'Urine', 'Gastric lavage', 'Stomach', 'Liver', 'Kidney', 'Injection site muscle', 'Muscle', 'Crop', 'Viterus humor', 'Bile'].includes(data.sample)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the sample',
      path: ['gender']
    })
  }
  if (!['Clinical', 'Alcohol', 'Drugs'].includes(data.test)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the test',
      path: ['gender']
    })
  }
})


// ============================================
// FULL SCHEMA - Merge BASE schemas, then apply ALL refinements
// ============================================

// ✅ Merge the BASE schemas (ZodObject)
export const fullToxicologySchemaBase = z.object({
  ...personalInfoSchemaBase.shape,
  ...sampleDetailsSchemaBase.shape,
})

// ✅ Apply all refinements to the merged schema
export const fullToxicologySchema = fullToxicologySchemaBase.superRefine((data, ctx) => {
  const address = data.address
  if (!address.town) {
      ctx.addIssue({
        code: 'custom',
        message: 'Town is required',
        path: ['address']
      })
    }
 
  if (!['Blood', 'Urine', 'Gastric lavage', 'Stomach', 'Liver', 'Kidney', 'Injection site muscle', 'Muscle', 'Crop', 'Viterus humor', 'Bile'].includes(data.sample)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the sample',
      path: ['gender']
    })
  }
  if (!['Clinical', 'Alcohol', 'Drugs'].includes(data.test)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the test',
      path: ['gender']
    })
  }
})

// ============================================
// TYPE EXPORTS
// ============================================

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type SampleDetails = z.infer<typeof sampleDetailsSchema>
export type FullToxicologyData = z.infer<typeof fullToxicologySchema>

// For zodResolver - use the base schemas
export const personalInfoSchemaForForm = personalInfoSchemaBase
export const sampleDetailsSchemaForForm = sampleDetailsSchemaBase
export const fullToxicologySchemaForForm = fullToxicologySchemaBase

// export type StepDataMap = {
//   1: PersonalInfo;
//   2: ContactDetails;
//   3: PassportDetails;
// }
