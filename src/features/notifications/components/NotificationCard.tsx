import type { INotification } from '../types';
import { Icon } from '@/shared/components/Icon';
import { formatDate } from '../utils/formatDate';
import { classNames } from '@/shared/utils/classNames';

interface NotificationCardProps {
  notification: INotification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

export const NotificationCard = ({
  notification,
  onMarkAsRead,
  onDelete,
}: NotificationCardProps) => {
  const { id, title, message, type, category, timestamp, isRead } = notification;

  const typeColors = {
    info: 'badge-info',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error',
  };

  return (
    <div
      className={classNames(
        'card glass-card notification-enter',
        !isRead && 'border-l-4 border-primary'
      )}
    >
      <div className="card-body p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <Icon type={type} className="text-2xl mt-1" />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className={classNames('font-semibold', !isRead && 'text-primary')}>{title}</h3>
                {!isRead && <span className="badge badge-xs badge-primary">New</span>}
              </div>
              <p className="text-sm text-base-content/70 mb-2">{message}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={classNames('badge badge-sm', typeColors[type])}>{type}</span>
                <span className="badge badge-sm badge-outline">{category}</span>
                <span className="text-xs text-base-content/50">{formatDate(timestamp)}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            {!isRead && (
              <button
                className="btn btn-ghost btn-xs"
                onClick={() => onMarkAsRead(id)}
                title="Mark as read"
              >
                ✓
              </button>
            )}
            <button
              className="btn btn-ghost btn-xs text-error"
              onClick={() => onDelete(id)}
              title="Delete"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
