// lib/types/notifications.ts

export type NotificationCategory = 
  | 'passport'
  | 'birth_certificate'
  | 'police_clearance'
  | 'theatre_equipment'
  | 'toxicology'


export interface Notification {
  id: number
  userId: string
  title: string
  message: string
  category: NotificationCategory
  applicationReference?: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateNotificationInput {
  userId: string
  title: string
  message: string
  category: NotificationCategory
  applicationType?: string
  applicationReference?: string
}