// lib/services/notification.service.ts
import { db } from '@/lib/db'
import type { 
  CreateNotificationInput, 
  Notification, 
  NotificationCategory 
} from '@/lib/types/notifications'

export class NotificationService {
  // Create a new notification
  async createNotification(input: CreateNotificationInput): Promise<Notification> {
    const result = await db`
      INSERT INTO notifications (
        user_id,
        title,
        message,
        category,
        application_type,
        application_reference,
        created_at
      ) VALUES (
        ${input.userId},
        ${input.title},
        ${input.message},
        ${input.category},
        ${input.applicationReference || null},
        NOW()
      )
      RETURNING *
    `
    
    if (!result || result.length === 0) {
      throw new Error('Failed to create notification')
    }
    
    return this.formatNotification(result[0])
  }

  // Get all notifications for a user (newest first)
  async getUserNotifications(
    userId: string, 
    limit: number = 50, 
    offset: number = 0
  ): Promise<Notification[]> {
    const results = await db`
      SELECT * FROM notifications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `
    
    return results ? results.map(this.formatNotification) : []
  }



  // Get notifications by type
  async getNotificationsByType(
    userId: string, 
  ): Promise<Notification[]> {
    const results = await db`
      SELECT * FROM notifications 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `
    
    return results ? results.map(this.formatNotification) : []
  }



  // Format notification from database row
  private formatNotification(row: any): Notification {
    return {
      id: row.id,
      userId: row.user_id,
      title: row.title,
      message: row.message,
      category: row.category,
      applicationReference: row.application_reference,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    }
  }

  // Helper: Create application submitted notification
  async notifyApplicationSubmitted(
    userId: string,
    applicationType: NotificationCategory,
    applicationReference: string
  ): Promise<Notification> {
    const messages: Record<NotificationCategory, { title: string; message: string }> = {
      passport: {
        title: 'Passport Application Submitted',
        message: 'Your passport application has been successfully submitted.'
      },
      birth_certificate: {
        title: 'Birth Certificate Application Submitted',
        message: 'Your birth certificate application has been successfully submitted.'
      },
      police_clearance: {
        title: 'Police Clearance Application Submitted',
        message: 'Your police clearance application has been successfully submitted.'
      },
      theatre_equipment: {
        title: 'Theatre Equipment Rental Request Submitted',
        message: 'Your theatre equipment rental request has been successfully submitted.'
      },
      toxicology: {
        title: 'Toxicology Test Application Submitted',
        message: 'Your toxicology test application has been successfully submitted.'
      },
    }

    const notificationData = messages[applicationType]
    
    return this.createNotification({
      userId,
      title: notificationData.title,
      message: notificationData.message,
      category: applicationType,
      applicationType: applicationType,
      applicationReference,
    })
  }
}

export const notificationService = new NotificationService()