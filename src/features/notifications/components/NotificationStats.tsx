import { useNotifications } from '../hooks/useNotifications';
import { NOTIFICATION_TYPES } from '@/core/config/constants';

export const NotificationStats = () => {
  const { notifications } = useNotifications();

  const stats = {
    total: notifications.length,
    unread: notifications.filter((n) => !n.isRead).length,
    info: notifications.filter((n) => n.type === NOTIFICATION_TYPES.INFO).length,
    success: notifications.filter((n) => n.type === NOTIFICATION_TYPES.SUCCESS).length,
    warning: notifications.filter((n) => n.type === NOTIFICATION_TYPES.WARNING).length,
    error: notifications.filter((n) => n.type === NOTIFICATION_TYPES.ERROR).length,
  };

  return (
    <div className="stats stats-vertical lg:stats-horizontal shadow glass-card w-full">
      <div className="stat">
        <div className="stat-title">Total</div>
        <div className="stat-value text-primary">{stats.total}</div>
        <div className="stat-desc">All notifications</div>
      </div>

      <div className="stat">
        <div className="stat-title">Unread</div>
        <div className="stat-value text-secondary">{stats.unread}</div>
        <div className="stat-desc">Needs attention</div>
      </div>

      <div className="stat">
        <div className="stat-title">Info</div>
        <div className="stat-value text-info">{stats.info}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Success</div>
        <div className="stat-value text-success">{stats.success}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Warning</div>
        <div className="stat-value text-warning">{stats.warning}</div>
      </div>

      <div className="stat">
        <div className="stat-title">Error</div>
        <div className="stat-value text-error">{stats.error}</div>
      </div>
    </div>
  );
};
