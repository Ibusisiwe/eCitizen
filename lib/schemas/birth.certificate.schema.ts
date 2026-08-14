// lib/schemas/birth.certificate.schema.ts
import { z } from 'zod'

// // Helper function to calculate age
// const calculateAge = (birthDate: string): number => {
//   return Math.floor((Date.now() - new Date(birthDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000))
// }

// ============================================
// BASE SCHEMAS (ZodObject - can be merged)
// ============================================

// Step 1: Child's Information - BASE
export const childInfoSchemaBase = z.object({
  firstNameChild: z.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  middleNameChild: z.string().optional(),
  lastNameChild: z.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  genderChild: z.enum(['', 'Male', 'Female'])
    .describe('Please select the gender'),
  notificationNumber: z.string(),
  dateOfBirthChild: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  placeOfBirth: z.object({
    town: z.string().min(2, 'Town is required'),
    constituency: z.string().min(2, 'Constituency is required'),
    county: z.string().min(2, 'County is required'),
  }),
})

// Step 2: Parent's Details - BASE
export const parentDetailsSchemaBase = z.object({
  firstNameParent: z.string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  middleNameParent: z.string().optional(),
  lastNameParent: z.string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  genderParent: z.enum(['', 'Male', 'Female'])
    .describe('Please select your gender'),
  phone: z.string()
    .regex(/^\d{9}$/, 'Phone must be nine digits'),
  dateOfBirthParent: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  idNumber: z.string()
    .regex(/^\d{6,9}$/, 'ID number must be a number with at least 6 digits no more than 9 digits'),
  address: z.object({
    town: z.string().min(2, 'Town is required'),
    constituency: z.string().min(2, 'Constituency is required'),
    county: z.string().min(2, 'County is required'),
  }),
})

// // Step 3: Passport Details - BASE
// export const passportDetailsSchemaBase = z.object({
//   // passportType: z.enum(['new', 'renewal', 'replacement'], {
//   //   errorMap: () => ({ message: 'Please select a passport type' }),
//   // }),
//   passportType: z.enum(['new', 'renewal', 'replacement'])
//     .describe('Please select a passport type'), // ✅ Add description
//   hasPreviousPassport: z.boolean().default(false),
//   previousPassportNumber: z.string().optional(),
//   travelPlans: z.object({
//     hasPlannedTravel: z.boolean().default(false),
//     travelDate: z.string()
//       .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
//       .optional(),
//     destination: z.string().optional(),
//   }),
//   emergencyContact: z.object({
//     name: z.string().min(2, 'Emergency contact name is required'),
//     relationship: z.string().min(2, 'Relationship is required'),
//     phone: z.string()
//     .regex(/^\d{9}$/, 'Phone must be nine digits'),
//   }),
// })


// ============================================
// REFINED SCHEMAS (ZodEffects - with superRefine)
// ============================================

// Step 1: Personal Information - REFINED
export const childInfoSchema = childInfoSchemaBase.superRefine((data, ctx) => {
  // const age = calculateAge(data.dateOfBirth)
  const gender = data.genderChild
  
  // if (age < 18) {
  //   ctx.addIssue({
  //     code: 'custom',
  //     message: 'Must be at least 18 years old',
  //     path: ['dateOfBirth']
  //   })
  // }

  if (!['Male', 'Female'].includes(gender)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the gender',
      path: ['genderChild']
    })
  }
})

// Step 2: Contact Details - REFINED
export const parentDetailsSchema = parentDetailsSchemaBase.superRefine((data, ctx) => {
  const gender = data.genderParent
  if (!['Male', 'Female'].includes(gender)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select your gender',
      path: ['genderParent']
    })
  }
})

// // Step 3: Passport Details - REFINED
// export const passportDetailsSchema = passportDetailsSchemaBase.superRefine((data, ctx) => {
//   // Previous passport validation
//   if (data.hasPreviousPassport && !data.previousPassportNumber) {
//     ctx.addIssue({
//       code: 'custom',
//       message: 'Previous passport number is required',
//       path: ['previousPassportNumber']
//     })
//   }
  
//   // Travel date validation
//   if (data.travelPlans.hasPlannedTravel && data.travelPlans.travelDate) {
//     const travelDate = new Date(data.travelPlans.travelDate)
//     const now = new Date()
    
//     if (travelDate <= now) {
//       ctx.addIssue({
//         code: 'custom',
//         message: 'Travel date must be in the future',
//         path: ['travelPlans', 'travelDate']
//       })
//     }
//   }
// })

// ============================================
// FULL SCHEMA - Merge BASE schemas, then apply ALL refinements
// ============================================

// ✅ Merge the BASE schemas (ZodObject)
export const fullBirthCertificateSchemaBase = z.object({
  ...childInfoSchemaBase.shape,
  ...parentDetailsSchemaBase.shape,
})

// ✅ Apply all refinements to the merged schema
export const fullBirthCertificateSchema = fullBirthCertificateSchemaBase.superRefine((data, ctx) => {
  // // 1. Age validation
  // const age = calculateAge(data.dateOfBirth)
  // if (age < 18) {
  //   ctx.addIssue({
  //     code: 'custom',
  //     message: 'Must be at least 18 years old',
  //     path: ['dateOfBirth']
  //   })
  // }

   // Gender choice 
  if (!['Male', 'Female'].includes(data.genderChild)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select the gender',
      path: ['genderChild']
    })
  }

  if (!['Male', 'Female'].includes(data.genderParent)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select your gender',
      path: ['genderParent']
    })
  }
  
  
})

// ============================================
// TYPE EXPORTS
// ============================================

export type ChildInfo = z.infer<typeof childInfoSchema>
export type ParentDetails = z.infer<typeof parentDetailsSchema>
export type FullBirthCertificateData = z.infer<typeof fullBirthCertificateSchema>

// For zodResolver - use the base schemas
export const childInfoSchemaForForm = childInfoSchemaBase
export const parentDetailsSchemaForForm = parentDetailsSchemaBase
export const fullBirthCertificateSchemaForForm = fullBirthCertificateSchemaBase

// export type StepDataMap = {
//   1: PersonalInfo;
//   2: ContactDetails;
//   3: PassportDetails;
// }
