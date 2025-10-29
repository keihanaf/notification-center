import type { INotification } from '../types';
import { logger } from '@/shared/utils/logger';

/**
 * Abstract notification service interface
 * Follows Dependency Inversion Principle
 */
export interface INotificationService {
  getNotifications(): Promise<INotification[]>;
  createNotification(notification: Omit<INotification, 'id' | 'timestamp'>): Promise<INotification>;
  markAsRead(id: string): Promise<void>;
  deleteNotification(id: string): Promise<void>;
}

/**
 * Concrete implementation of notification service
 * Follows Single Responsibility and Open/Closed principles
 */
export class NotificationService implements INotificationService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getNotifications(): Promise<INotification[]> {
    try {
      const response = await fetch(`${this.baseUrl}/notifications`);
      if (!response.ok) throw new Error('Failed to fetch notifications');
      return await response.json();
    } catch (error) {
      logger.error('Error fetching notifications:', error);
      throw error;
    }
  }

  async createNotification(
    notification: Omit<INotification, 'id' | 'timestamp'>
  ): Promise<INotification> {
    try {
      const newNotification: INotification = {
        ...notification,
        id: crypto.randomUUID(),
        timestamp: Date.now(),
      };

      const response = await fetch(`${this.baseUrl}/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newNotification),
      });

      if (!response.ok) throw new Error('Failed to create notification');
      return await response.json();
    } catch (error) {
      logger.error('Error creating notification:', error);
      throw error;
    }
  }

  async markAsRead(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/notifications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isRead: true }),
      });

      if (!response.ok) throw new Error('Failed to mark notification as read');
    } catch (error) {
      logger.error('Error marking notification as read:', error);
      throw error;
    }
  }

  async deleteNotification(id: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/notifications/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete notification');
    } catch (error) {
      logger.error('Error deleting notification:', error);
      throw error;
    }
  }
}
