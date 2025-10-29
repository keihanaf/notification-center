import {
  NOTIFICATION_TYPES,
  NOTIFICATION_CATEGORIES,
} from "@/core/config/constants";

export type NotificationType =
  (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES];
export type NotificationCategory =
  (typeof NOTIFICATION_CATEGORIES)[keyof typeof NOTIFICATION_CATEGORIES];

export interface INotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  category: NotificationCategory;
  timestamp: number;
  isRead: boolean;
}

export interface INotificationFilter {
  type?: NotificationType;
  category?: NotificationCategory;
  isRead?: boolean;
}

export interface INotificationState {
  notifications: INotification[];
  filter: INotificationFilter;
  isLoading: boolean;
  error: string | null;
}
