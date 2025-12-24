"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Notification } from "@/lib/types"
import { placeholderNotifications, placeholderUsers } from "@/lib/placeholder-data"

interface NotificationsContextType {
  notifications: Notification[]
  acknowledgeNotification: (notificationId: string) => void
  getNotificationById: (notificationId: string) => Notification | undefined
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined)

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(placeholderNotifications)

  const acknowledgeNotification = (notificationId: string) => {
    const currentUser = placeholderUsers.find((u) => u.user_role === "Primary Admin")
    if (!currentUser) return

    setNotifications((prev) =>
      prev.map((n) =>
        n.notification_id === notificationId
          ? {
              ...n,
              acknowledged_at: new Date().toISOString(),
              acknowledged_by: currentUser.user_id,
            }
          : n,
      ),
    )
  }

  const getNotificationById = (notificationId: string) => {
    return notifications.find((n) => n.notification_id === notificationId)
  }

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        acknowledgeNotification,
        getNotificationById,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationsProvider")
  }
  return context
}
