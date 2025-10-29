import type { NotificationType } from '@/features/notifications/types';

interface IconProps {
  type: NotificationType;
  className?: string;
}

export const Icon = ({ type, className = '' }: IconProps) => {
  const icons: Record<NotificationType, string> = {
    info: '🔵',
    success: '✅',
    warning: '⚠️',
    error: '❌',
  };

  return <span className={className}>{icons[type]}</span>;
};
