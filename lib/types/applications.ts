// lib/types/applications.ts
export type ApplicationType = 
  | 'passport' 
  | 'birth-certificate' 
  | 'police-clearance' 
  | 'theatre' 
  | 'toxicology'

export type BaseApplication = {
  id: number
  userId: string
  applicationReference: string
  createdAt: Date
  updatedAt: Date
}

export type PassportApplication = BaseApplication & {
  type: 'passport'
  firstName: string
  middleName?: string
  lastName: string
  gender: string
  dateOfBirth: string
  idNumber: string
  placeOfBirth: any
  email: string
  phone: string
  address: any
  mailingAddressSame: boolean
  mailingAddress?: any
  passportType: string
  hasPreviousPassport: boolean
  previousPassportNumber?: string
  travelPlans: any
  emergencyContact: any
}

export type BirthCertificateApplication = BaseApplication & {
  type: 'birth-certificate'
  childFirstName: string
  childMiddleName?: string
  childLastName: string
  childGender: string
  notificationNumber: string
  childDateOfBirth: string
  childPlaceOfBirth: any
  parentFirstName: string
  parentMiddleName?: string
  parentLastName: string
  parentGender: string
  parentPhone: string
  parentDateOfBirth: string
  parentIdNumber: string
  parentAddress: any
}

export type PoliceClearanceApplication = BaseApplication & {
  type: 'police-clearance'
  firstName: string
  middleName?: string
  lastName: string
  gender: string
  phone: string
  dateOfBirth: string
  idNumber: string
  address: any
}

export type TheatreApplication = BaseApplication & {
  type: 'theatre'
  firstName: string
  middleName?: string
  lastName: string
  idNumber: string
  phone: string
  address: any
  equipmentType: string
  startDate: string
  endDate: string
}

export type ToxicologyApplication = BaseApplication & {
  type: 'toxicology'
  firstName: string
  middleName?: string
  lastName: string
  idNumber: string
  phone: string
  address: any
  sampleType: string
  testType: string
}

export type AnyApplication = 
  | PassportApplication 
  | BirthCertificateApplication 
  | PoliceClearanceApplication 
  | TheatreApplication 
  | ToxicologyApplication