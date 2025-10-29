import type { INotification, INotificationFilter } from '../types';

export const filterNotifications = (
  notifications: INotification[],
  filter: INotificationFilter
): INotification[] => {
  return notifications.filter((notification) => {
    if (filter.type && notification.type !== filter.type) {
      return false;
    }

    if (filter.category && notification.category !== filter.category) {
      return false;
    }

    if (filter.isRead !== undefined && notification.isRead !== filter.isRead) {
      return false;
    }

    return true;
  });
};
