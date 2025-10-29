import { useState } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { useNotificationFilter } from '../hooks/useNotificationFilter';
import { NotificationCard } from './NotificationCard';
import { Button } from '@/shared/components/Button';
import { Modal } from '@/shared/components/Modal';
import { Spinner } from '@/shared/components/Spinner';
import type { NotificationType } from '../types';
import { NOTIFICATION_TYPES } from '@/core/config/constants';

export const NotificationList = () => {
  const {
    notifications,
    filter,
    isLoading,
    markAsRead,
    removeNotification,
    markAllAsRead,
    clearAll,
    setFilter,
  } = useNotifications();

  const [showClearModal, setShowClearModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | NotificationType>('all');

  const filteredNotifications = useNotificationFilter(notifications, filter);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleTabChange = (tab: 'all' | NotificationType) => {
    setActiveTab(tab);
    if (tab === 'all') {
      setFilter({});
    } else {
      setFilter({ type: tab });
    }
  };

  const handleClearAll = () => {
    clearAll();
    setShowClearModal(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Notifications</h2>
          <p className="text-sm text-base-content/70">
            {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              Mark All Read
            </Button>
          )}
          {notifications.length > 0 && (
            <Button variant="error" size="sm" onClick={() => setShowClearModal(true)}>
              Clear All
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="tabs tabs-boxed glass-card">
        <button
          className={`tab ${activeTab === 'all' ? 'tab-active' : ''}`}
          onClick={() => handleTabChange('all')}
        >
          All
        </button>
        {Object.values(NOTIFICATION_TYPES).map((type) => (
          <button
            key={type}
            className={`tab ${activeTab === type ? 'tab-active' : ''}`}
            onClick={() => handleTabChange(type as NotificationType)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Notification Cards */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="card glass-card">
            <div className="card-body text-center py-12">
              <p className="text-base-content/50">No notifications to display</p>
            </div>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onMarkAsRead={markAsRead}
              onDelete={removeNotification}
            />
          ))
        )}
      </div>

      {/* Clear All Modal */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        title="Clear All Notifications"
        actions={
          <>
            <Button variant="ghost" onClick={() => setShowClearModal(false)}>
              Cancel
            </Button>
            <Button variant="error" onClick={handleClearAll}>
              Clear All
            </Button>
          </>
        }
      >
        <p>Are you sure you want to clear all notifications? This action cannot be undone.</p>
      </Modal>
    </div>
  );
};
