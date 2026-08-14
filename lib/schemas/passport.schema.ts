// lib/schemas/passport.schema.ts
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
  gender: z.enum(['', 'Male', 'Female'])
    .describe('Please select your gender'),
  dateOfBirth: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format'),
  idNumber: z.string()
    .regex(/^\d{6,9}$/, 'ID number must be a number with at least 6 digits no more than 9 digits'),
  placeOfBirth: z.object({
    town: z.string().min(2, 'Town is required'),
    constituency: z.string().min(2, 'Constituency is required'),
    county: z.string().min(2, 'County is required'),
  }),
})

// Step 2: Contact Details - BASE
export const contactDetailsSchemaBase = z.object({
  email: z
    .email('Invalid email address')
    .min(5, 'Email is required'),
  confirmEmail: z
    .email('Invalid email address'),
  phone: z.string()
    .regex(/^\d{9}$/, 'Phone must be nine digits'),
  address: z.object({
    street: z.string().min(5, 'Street address is required'),
    aptUnit: z.string().optional(),
    town: z.string().min(2, 'Town is required'),
    constituency: z.string().min(2, 'Constituency is required'),
    county: z.string().min(2, 'County is required'),
  }),
  mailingAddressSame: z.boolean().default(true),
  mailingAddress: z.object({
    street: z.string().optional(),
    aptUnit: z.string().optional(),
    town: z.string().optional(),
    constituency: z.string().optional(),
    county: z.string().optional(),
  }).optional(),
})

// Step 3: Passport Details - BASE
export const passportDetailsSchemaBase = z.object({
  // passportType: z.enum(['new', 'renewal', 'replacement'], {
  //   errorMap: () => ({ message: 'Please select a passport type' }),
  // }),
  passportType: z.enum(['new', 'renewal', 'replacement'])
    .describe('Please select a passport type'), // ✅ Add description
  hasPreviousPassport: z.boolean().default(false),
  previousPassportNumber: z.string().optional(),
  travelPlans: z.object({
    hasPlannedTravel: z.boolean().default(false),
    travelDate: z.string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format')
      .optional(),
    destination: z.string().optional(),
  }),
  emergencyContact: z.object({
    name: z.string().min(2, 'Emergency contact name is required'),
    relationship: z.string().min(2, 'Relationship is required'),
    phone: z.string()
    .regex(/^\d{9}$/, 'Phone must be nine digits'),
  }),
})

// ============================================
// REFINED SCHEMAS (ZodEffects - with superRefine)
// ============================================

// Step 1: Personal Information - REFINED
export const personalInfoSchema = personalInfoSchemaBase.superRefine((data, ctx) => {
  const age = calculateAge(data.dateOfBirth)
  const gender = data.gender
  
  if (age < 18) {
    ctx.addIssue({
      code: 'custom',
      message: 'Must be at least 18 years old',
      path: ['dateOfBirth']
    })
  }

  if (!['Male', 'Female'].includes(gender)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select your gender',
      path: ['gender']
    })
  }
})

// Step 2: Contact Details - REFINED
export const contactDetailsSchema = contactDetailsSchemaBase.superRefine((data, ctx) => {
  // Email confirmation
  if (data.email !== data.confirmEmail) {
    ctx.addIssue({
      code: 'custom',
      message: 'Emails do not match',
      path: ['confirmEmail']
    })
  }
  
  // Mailing address validation
  if (!data.mailingAddressSame && data.mailingAddress) {
    const addr = data.mailingAddress
    
    if (!addr.street) {
      ctx.addIssue({
        code: 'custom',
        message: 'Street is required for mailing address',
        path: ['mailingAddress', 'street']
      })
    }
    
    if (!addr.town) {
      ctx.addIssue({
        code: 'custom',
        message: 'Town is required for mailing address',
        path: ['mailingAddress', 'town']
      })
    }
    
    if (!addr.constituency) {
      ctx.addIssue({
        code: 'custom',
        message: 'Constituency is required for mailing address',
        path: ['mailingAddress', 'constituency']
      })
    }
    
    if (!addr.county) {
      ctx.addIssue({
        code: 'custom',
        message: 'County is required for mailing address',
        path: ['mailingAddress', 'county']
      })
    }
  }
})

// Step 3: Passport Details - REFINED
export const passportDetailsSchema = passportDetailsSchemaBase.superRefine((data, ctx) => {
  // Previous passport validation
  if (data.hasPreviousPassport && !data.previousPassportNumber) {
    ctx.addIssue({
      code: 'custom',
      message: 'Previous passport number is required',
      path: ['previousPassportNumber']
    })
  }
  
  // Travel date validation
  if (data.travelPlans.hasPlannedTravel && data.travelPlans.travelDate) {
    const travelDate = new Date(data.travelPlans.travelDate)
    const now = new Date()
    
    if (travelDate <= now) {
      ctx.addIssue({
        code: 'custom',
        message: 'Travel date must be in the future',
        path: ['travelPlans', 'travelDate']
      })
    }
  }
})

// ============================================
// FULL SCHEMA - Merge BASE schemas, then apply ALL refinements
// ============================================

// ✅ Merge the BASE schemas (ZodObject)
export const fullPassportSchemaBase = z.object({
  ...personalInfoSchemaBase.shape,
  ...contactDetailsSchemaBase.shape,
  ...passportDetailsSchemaBase.shape,
})

// ✅ Apply all refinements to the merged schema
export const fullPassportSchema = fullPassportSchemaBase.superRefine((data, ctx) => {
  // 1. Age validation
  const age = calculateAge(data.dateOfBirth)
  if (age < 18) {
    ctx.addIssue({
      code: 'custom',
      message: 'Must be at least 18 years old',
      path: ['dateOfBirth']
    })
  }

   // Gender choice 
  if (!['Male', 'Female'].includes(data.gender)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Please select your gender',
      path: ['gender']
    })
  }
  
  // 2. Email confirmation
  if (data.email !== data.confirmEmail) {
    ctx.addIssue({
      code: 'custom',
      message: 'Emails do not match',
      path: ['confirmEmail']
    })
  }
  
  // 3. Mailing address validation
  if (!data.mailingAddressSame && data.mailingAddress) {
    const addr = data.mailingAddress
    
    if (!addr.street) {
      ctx.addIssue({
        code: 'custom',
        message: 'Street is required for mailing address',
        path: ['mailingAddress', 'street']
      })
    }
    
    if (!addr.town) {
      ctx.addIssue({
        code: 'custom',
        message: 'Town is required for mailing address',
        path: ['mailingAddress', 'town']
      })
    }
    
    if (!addr.constituency) {
      ctx.addIssue({
        code: 'custom',
        message: 'Constituency is required for mailing address',
        path: ['mailingAddress', 'constituency']
      })
    }
  
    
    if (!addr.county) {
      ctx.addIssue({
        code: 'custom',
        message: 'County is required for mailing address',
        path: ['mailingAddress', 'county']
      })
    }
  }
  
  // 4. Previous passport validation
  if (data.hasPreviousPassport && !data.previousPassportNumber) {
    ctx.addIssue({
      code: 'custom',
      message: 'Previous passport number is required',
      path: ['previousPassportNumber']
    })
  }
  
  // 5. Travel date validation
  if (data.travelPlans.hasPlannedTravel && data.travelPlans.travelDate) {
    const travelDate = new Date(data.travelPlans.travelDate)
    const now = new Date()
    
    if (travelDate <= now) {
      ctx.addIssue({
        code: 'custom',
        message: 'Travel date must be in the future',
        path: ['travelPlans', 'travelDate']
      })
    }
  }
})

// ============================================
// TYPE EXPORTS
// ============================================

export type PersonalInfo = z.infer<typeof personalInfoSchema>
export type ContactDetails = z.infer<typeof contactDetailsSchema>
export type PassportDetails = z.infer<typeof passportDetailsSchema>
export type FullPassportData = z.infer<typeof fullPassportSchema>

// For zodResolver - use the base schemas
export const personalInfoSchemaForForm = personalInfoSchemaBase
export const contactDetailsSchemaForForm = contactDetailsSchemaBase
export const passportDetailsSchemaForForm = passportDetailsSchemaBase
export const fullPassportSchemaForForm = fullPassportSchemaBase

// export type StepDataMap = {
//   1: PersonalInfo;
//   2: ContactDetails;
//   3: PassportDetails;
// }
