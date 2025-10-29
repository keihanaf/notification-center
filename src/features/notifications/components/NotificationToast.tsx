import { useEffect, useState } from 'react';
import type { INotification } from '../types';
import { Icon } from '@/shared/components/Icon';
import { APP_CONFIG } from '@/core/config/constants';

export const NotificationToast = () => {
  const [toasts, setToasts] = useState<INotification[]>([]);

  useEffect(() => {
    const handleShowToast = (event: Event) => {
      const customEvent = event as CustomEvent<INotification>;
      const notification = customEvent.detail;

      setToasts((prev) => [...prev, notification]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== notification.id));
      }, APP_CONFIG.TOAST_DURATION);
    };

    window.addEventListener('show-toast', handleShowToast);
    return () => window.removeEventListener('show-toast', handleShowToast);
  }, []);

  const alertTypes = {
    info: 'alert-info',
    success: 'alert-success',
    warning: 'alert-warning',
    error: 'alert-error',
  };

  return (
    <div className="toast toast-top toast-end z-50">
      {toasts.map((toast) => (
        <div key={toast.id} className={`alert ${alertTypes[toast.type]} shadow-lg toast-enter`}>
          <div className="flex items-center gap-2">
            <Icon type={toast.type} />
            <div>
              <div className="font-bold">{toast.title}</div>
              <div className="text-xs">{toast.message}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
