export const APP_CONFIG = {
  APP_NAME: "Notification Center",
  API_BASE_URL: "http://localhost:3001",
  NOTIFICATION_POLL_INTERVAL: 5000,
  TOAST_DURATION: 3000,
  MAX_NOTIFICATIONS: 100,
} as const;

export const NOTIFICATION_TYPES = {
  INFO: "info",
  SUCCESS: "success",
  WARNING: "warning",
  ERROR: "error",
} as const;

export const NOTIFICATION_CATEGORIES = {
  SYSTEM: "system",
  USER: "user",
  SECURITY: "security",
  UPDATE: "update",
} as const;

export const THEME_OPTIONS = ["light", "dark", "cupcake", "dracula"] as const;

export const LOCAL_STORAGE_KEYS = {
  THEME: "notification-center-theme",
  NOTIFICATIONS: "notification-center-notifications",
} as const;
