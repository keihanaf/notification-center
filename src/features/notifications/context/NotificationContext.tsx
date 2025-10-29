import { createContext, useReducer, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import { notificationReducer, initialNotificationState } from './NotificationReducer';
import type { INotification, INotificationState, INotificationFilter } from '../types';
import { MockNotificationAPI } from '../services/MockNotificationAPI';
import { logger } from '@/shared/utils/logger';

interface INotificationContext extends INotificationState {
  addNotification: (notification: INotification) => void;
  removeNotification: (id: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
  setFilter: (filter: INotificationFilter) => void;
  showToast: (notification: INotification) => void;
}

export const NotificationContext = createContext<INotificationContext | undefined>(undefined);

interface NotificationProviderProps {
  children: ReactNode;
}

export const NotificationProvider = ({ children }: NotificationProviderProps) => {
  const [state, dispatch] = useReducer(notificationReducer, initialNotificationState);

  useEffect(() => {
    const initialNotifications = MockNotificationAPI.generateInitialNotifications(5);
    dispatch({ type: 'SET_NOTIFICATIONS', payload: initialNotifications });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newNotification = MockNotificationAPI.generateRandomNotification();
      dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
      showToast(newNotification);
      logger.info('New notification received:', newNotification.title);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const addNotification = useCallback((notification: INotification) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  }, []);

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  const markAsRead = useCallback((id: string) => {
    dispatch({ type: 'MARK_AS_READ', payload: id });
  }, []);

  const markAllAsRead = useCallback(() => {
    dispatch({ type: 'MARK_ALL_AS_READ' });
  }, []);

  const clearAll = useCallback(() => {
    dispatch({ type: 'CLEAR_ALL' });
  }, []);

  const setFilter = useCallback((filter: INotificationFilter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const showToast = useCallback((notification: INotification) => {
    window.dispatchEvent(new CustomEvent('show-toast', { detail: notification }));
  }, []);

  const value: INotificationContext = {
    ...state,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    setFilter,
    showToast,
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};
