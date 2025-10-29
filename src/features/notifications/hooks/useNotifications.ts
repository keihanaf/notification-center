import { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

/**
 * Custom hook to access notification context
 * Follows Dependency Inversion Principle
 */
export const useNotifications = () => {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );
  }

  return context;
};
