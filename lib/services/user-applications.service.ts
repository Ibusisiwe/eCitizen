// lib/services/user-applications.service.ts
import { db } from '@/lib/db'
import { AnyApplication, ApplicationType } from '@/lib/types/applications'

export class UserApplicationsService {
  // Fetch all applications for a user from all tables
  async getAllUserApplications(userId: string): Promise<AnyApplication[]> {
    try {
      // Fetch from all 5 tables in parallel for better performance
      const [
        passportApps,
        birthCertApps,
        policeClearanceApps,
        theatreApps,
        toxicologyApps
      ] = await Promise.all([
        this.getPassportApplications(userId),
        this.getBirthCertificateApplications(userId),
        this.getPoliceClearanceApplications(userId),
        this.getTheatreApplications(userId),
        this.getToxicologyApplications(userId)
      ])

      // Combine all applications and sort by created date (newest first)
      const allApplications = [
        ...passportApps,
        ...birthCertApps,
        ...policeClearanceApps,
        ...theatreApps,
        ...toxicologyApps
      ]

      return allApplications.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    } catch (error) {
      console.error('Error fetching user applications:', error)
      throw new Error('Failed to fetch applications')
    }
  }

  // Get a specific application by ID and type
  async getApplicationById(userId: string, applicationId: string, type: ApplicationType): Promise<AnyApplication | null> {
    switch (type) {
      case 'passport':
        return this.getPassportApplicationById(userId, applicationId)
      case 'birth-certificate':
        return this.getBirthCertificateApplicationById(userId, applicationId)
      case 'police-clearance':
        return this.getPoliceClearanceApplicationById(userId, applicationId)
      case 'theatre':
        return this.getTheatreApplicationById(userId, applicationId)
      case 'toxicology':
        return this.getToxicologyApplicationById(userId, applicationId)
      default:
        return null
    }
  }

  // Individual table fetch methods
  private async getPassportApplications(userId: string): Promise<AnyApplication[]> {
    const results = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        gender,
        date_of_birth as "dateOfBirth",
        id_number as "idNumber",
        place_of_birth as "placeOfBirth",
        email,
        phone,
        address,
        mailing_address_same as "mailingAddressSame",
        mailing_address as "mailingAddress",
        passport_type as "passportType",
        has_previous_passport as "hasPreviousPassport",
        previous_passport_number as "previousPassportNumber",
        travel_plans as "travelPlans",
        emergency_contact as "emergencyContact",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM passport_applications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results.map(row => ({
      ...row,
      type: 'passport' as ApplicationType
    })) as AnyApplication[]
  }

  private async getBirthCertificateApplications(userId: string): Promise<AnyApplication[]> {
    const results = await db`
      SELECT 
        id,
        user_id as "userId",
        child_first_name as "childFirstName",
        child_middle_name as "childMiddleName",
        child_last_name as "childLastName",
        child_gender as "childGender",
        notification_number as "notificationNumber",
        child_date_of_birth as "childDateOfBirth",
        child_place_of_birth as "childPlaceOfBirth",
        parent_first_name as "parentFirstName",
        parent_middle_name as "parentMiddleName",
        parent_last_name as "parentLastName",
        parent_gender as "parentGender",
        parent_phone as "parentPhone",
        parent_date_of_birth as "parentDateOfBirth",
        parent_id_number as "parentIdNumber",
        parent_address as "parentAddress",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM birth_certificate_applications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results.map(row => ({
      ...row,
      type: 'birth-certificate' as ApplicationType
    })) as AnyApplication[]
  }

  private async getPoliceClearanceApplications(userId: string): Promise<AnyApplication[]> {
    const results = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        gender,
        phone,
        date_of_birth as "dateOfBirth",
        id_number as "idNumber",
        address,
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM police_clearance_applications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results.map(row => ({
      ...row,
      type: 'police-clearance' as ApplicationType
    })) as AnyApplication[]
  }

  private async getTheatreApplications(userId: string): Promise<AnyApplication[]> {
    const results = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        id_number as "idNumber",
        phone,
        address,
        equipment_type as "equipmentType",
        start_date as "startDate",
        end_date as "endDate",
        borrowing_duration as "borrowingDuration",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM theatre_applications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results.map(row => ({
      ...row,
      type: 'theatre' as ApplicationType
    })) as AnyApplication[]
  }

  private async getToxicologyApplications(userId: string): Promise<AnyApplication[]> {
    const results = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        id_number as "idNumber",
        phone,
        address,
        sample_type as "sampleType",
        test_type as "testType",
        test_results as "testResults",
        tested_by as "testedBy",
        tested_at as "testedAt",
        result_summary as "resultSummary",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM toxicology_applications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results.map(row => ({
      ...row,
      type: 'toxicology' as ApplicationType
    })) as AnyApplication[]
  }

  // Individual get by ID methods
  private async getPassportApplicationById(userId: string, applicationId: string): Promise<AnyApplication | null> {
    const [result] = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        gender,
        date_of_birth as "dateOfBirth",
        id_number as "idNumber",
        place_of_birth as "placeOfBirth",
        email,
        phone,
        address,
        mailing_address_same as "mailingAddressSame",
        mailing_address as "mailingAddress",
        passport_type as "passportType",
        has_previous_passport as "hasPreviousPassport",
        previous_passport_number as "previousPassportNumber",
        travel_plans as "travelPlans",
        emergency_contact as "emergencyContact",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM passport_applications 
      WHERE id = ${applicationId} AND user_id = ${userId}
    `
    
    return result ? { ...result, type: 'passport' as ApplicationType } as AnyApplication : null
  } 

  private async getBirthCertificateApplicationById(userId: string, applicationId: string): Promise<AnyApplication | null> {
    const [result] = await db`
      SELECT 
        id,
        user_id as "userId",
        child_first_name as "childFirstName",
        child_middle_name as "childMiddleName",
        child_last_name as "childLastName",
        child_gender as "childGender",
        notification_number as "notificationNumber",
        child_date_of_birth as "childDateOfBirth",
        child_place_of_birth as "childPlaceOfBirth",
        parent_first_name as "parentFirstName",
        parent_middle_name as "parentMiddleName",
        parent_last_name as "parentLastName",
        parent_gender as "parentGender",
        parent_phone as "parentPhone",
        parent_date_of_birth as "parentDateOfBirth",
        parent_id_number as "parentIdNumber",
        parent_address as "parentAddress",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM birth_certificate_applications 
      WHERE id = ${applicationId} AND user_id = ${userId}
    `
    
    return result ? { ...result, type: 'birth-certificate' as ApplicationType } as AnyApplication : null
  }

  private async getPoliceClearanceApplicationById(userId: string, applicationId: string): Promise<AnyApplication | null> {
    const [result] = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        gender,
        phone,
        date_of_birth as "dateOfBirth",
        id_number as "idNumber",
        address,
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM police_clearance_applications 
      WHERE id = ${applicationId} AND user_id = ${userId}
    `
    
    return result ? { ...result, type: 'police-clearance' as ApplicationType } as AnyApplication : null
  }

  private async getTheatreApplicationById(userId: string, applicationId: string): Promise<AnyApplication | null> {
    const [result] = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        id_number as "idNumber",
        phone,
        address,
        equipment_type as "equipmentType",
        start_date as "startDate",
        end_date as "endDate",
        borrowing_duration as "borrowingDuration",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM theatre_applications 
      WHERE id = ${applicationId} AND user_id = ${userId}
    `
    
    return result ? { ...result, type: 'theatre' as ApplicationType } as AnyApplication : null
  }

  private async getToxicologyApplicationById(userId: string, applicationId: string): Promise<AnyApplication | null> {
    const [result] = await db`
      SELECT 
        id,
        user_id as "userId",
        first_name as "firstName",
        middle_name as "middleName",
        last_name as "lastName",
        id_number as "idNumber",
        phone,
        address,
        sample_type as "sampleType",
        test_type as "testType",
        test_results as "testResults",
        tested_by as "testedBy",
        tested_at as "testedAt",
        result_summary as "resultSummary",
        status,
        application_reference as "applicationReference",
        created_at as "createdAt",
        updated_at as "updatedAt",
        reviewed_by as "reviewedBy",
        reviewed_at as "reviewedAt",
        admin_comments as "adminComments"
      FROM toxicology_applications 
      WHERE id = ${applicationId} AND user_id = ${userId}
    `
    
    return result ? { ...result, type: 'toxicology' as ApplicationType } as AnyApplication : null
  }
}

export const userApplicationsService = new UserApplicationsService()