import { describe, it, expect } from '@jest/globals';
import { filterNotifications } from '@/features/notifications/utils/filterNotifications';
import { formatDate } from '@/features/notifications/utils/formatDate';
import type { INotification } from '@/features/notifications/types';
import { NOTIFICATION_TYPES, NOTIFICATION_CATEGORIES } from '@/core/config/constants';

describe('Notification Utils', () => {
  describe('filterNotifications', () => {
    const mockNotifications: INotification[] = [
      {
        id: '1',
        title: 'Test 1',
        message: 'Message 1',
        type: NOTIFICATION_TYPES.INFO,
        category: NOTIFICATION_CATEGORIES.SYSTEM,
        timestamp: Date.now(),
        isRead: false,
      },
      {
        id: '2',
        title: 'Test 2',
        message: 'Message 2',
        type: NOTIFICATION_TYPES.SUCCESS,
        category: NOTIFICATION_CATEGORIES.USER,
        timestamp: Date.now(),
        isRead: true,
      },
      {
        id: '3',
        title: 'Test 3',
        message: 'Message 3',
        type: NOTIFICATION_TYPES.ERROR,
        category: NOTIFICATION_CATEGORIES.SECURITY,
        timestamp: Date.now(),
        isRead: false,
      },
    ];

    it('should return all notifications when no filter is applied', () => {
      const result = filterNotifications(mockNotifications, {});
      expect(result).toHaveLength(3);
    });

    it('should filter by type', () => {
      const result = filterNotifications(mockNotifications, {
        type: NOTIFICATION_TYPES.INFO,
      });
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe(NOTIFICATION_TYPES.INFO);
    });

    it('should filter by category', () => {
      const result = filterNotifications(mockNotifications, {
        category: NOTIFICATION_CATEGORIES.USER,
      });
      expect(result).toHaveLength(1);
      expect(result[0].category).toBe(NOTIFICATION_CATEGORIES.USER);
    });

    it('should filter by read status', () => {
      const result = filterNotifications(mockNotifications, { isRead: false });
      expect(result).toHaveLength(2);
      expect(result.every((n) => !n.isRead)).toBe(true);
    });

    it('should apply multiple filters', () => {
      const result = filterNotifications(mockNotifications, {
        type: NOTIFICATION_TYPES.INFO,
        isRead: false,
      });
      expect(result).toHaveLength(1);
      expect(result[0].type).toBe(NOTIFICATION_TYPES.INFO);
      expect(result[0].isRead).toBe(false);
    });
  });

  describe('formatDate', () => {
    it('should return "Just now" for recent timestamps', () => {
      const now = Date.now();
      expect(formatDate(now)).toBe('Just now');
    });

    it('should return minutes ago', () => {
      const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
      expect(formatDate(fiveMinutesAgo)).toBe('5 minutes ago');
    });

    it('should return hours ago', () => {
      const twoHoursAgo = Date.now() - 2 * 60 * 60 * 1000;
      expect(formatDate(twoHoursAgo)).toBe('2 hours ago');
    });

    it('should return days ago', () => {
      const threeDaysAgo = Date.now() - 3 * 24 * 60 * 60 * 1000;
      expect(formatDate(threeDaysAgo)).toBe('3 days ago');
    });
  });
});
