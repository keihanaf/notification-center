import type { INotification, NotificationType, NotificationCategory } from '../types';
import { NOTIFICATION_TYPES, NOTIFICATION_CATEGORIES } from '@/core/config/constants';

/**
 * Mock notification generator for simulating real-time notifications
 * Follows Single Responsibility Principle
 */
export class MockNotificationAPI {
  private static readonly MOCK_TITLES = [
    'System Update Available',
    'New Message Received',
    'Security Alert',
    'Task Completed',
    'Payment Processed',
    'Profile Updated',
    'New Comment',
    'File Uploaded',
  ];

  private static readonly MOCK_MESSAGES = [
    'Your system has a new update ready to install.',
    'You have received a new message from a team member.',
    'Unusual login activity detected on your account.',
    'Your scheduled task has been completed successfully.',
    'Your payment has been processed.',
    'Your profile information has been updated.',
    'Someone commented on your post.',
    'Your file has been uploaded successfully.',
  ];

  static generateRandomNotification(): INotification {
    const types = Object.values(NOTIFICATION_TYPES);
    const categories = Object.values(NOTIFICATION_CATEGORIES);

    const randomType = types[Math.floor(Math.random() * types.length)] as NotificationType;
    const randomCategory = categories[
      Math.floor(Math.random() * categories.length)
    ] as NotificationCategory;
    const randomTitle = this.MOCK_TITLES[Math.floor(Math.random() * this.MOCK_TITLES.length)];
    const randomMessage = this.MOCK_MESSAGES[Math.floor(Math.random() * this.MOCK_MESSAGES.length)];

    return {
      id: crypto.randomUUID(),
      title: randomTitle,
      message: randomMessage,
      type: randomType,
      category: randomCategory,
      timestamp: Date.now(),
      isRead: false,
    };
  }

  static generateInitialNotifications(count: number = 5): INotification[] {
    return Array.from({ length: count }, () => this.generateRandomNotification());
  }
}
