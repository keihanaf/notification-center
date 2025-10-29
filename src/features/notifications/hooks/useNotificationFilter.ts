import { useMemo } from 'react';
import type { INotification, INotificationFilter } from '../types';
import { filterNotifications } from '../utils/filterNotifications';

/**
 * Custom hook for filtering notifications with memoization
 * Follows Single Responsibility Principle
 */
export const useNotificationFilter = (
  notifications: INotification[],
  filter: INotificationFilter
): INotification[] => {
  return useMemo(() => filterNotifications(notifications, filter), [notifications, filter]);
};
