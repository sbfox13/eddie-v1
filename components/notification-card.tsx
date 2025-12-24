"use client"

import { AlertTriangle, RefreshCw, Newspaper, X } from "lucide-react"
import { getCameraById, getSiteById } from "@/lib/data-helpers"
import { formatDateTime } from "@/lib/format"
import type { Notification } from "@/lib/types"
import { cn } from "@/lib/utils"

interface NotificationCardProps {
  notification: Notification
  showDismiss?: boolean
  onDismiss?: () => void
  onPress: () => void
}

export function NotificationCard({ notification, showDismiss = false, onDismiss, onPress }: NotificationCardProps) {
  const camera = notification.camera_id ? getCameraById(notification.camera_id) : null
  const site = getSiteById(notification.site_id)
  const needsAcknowledgment = notification.notification_type === "AI Alert" && notification.acknowledged_at === null

  let bgTint = "bg-eddie-ocean/5 border-eddie-ocean/20"
  let iconBg = "bg-eddie-ocean/10"
  let iconColor = "text-eddie-ocean"
  let Icon = Newspaper
  let title = "News from Eddie"
  let subtitle = notification.headline || ""
  let source = "Eddie Team"

  if (notification.notification_type === "AI Alert") {
    bgTint = "bg-eddie-red/5 border-eddie-red/20"
    iconBg = "bg-eddie-red/10"
    iconColor = "text-eddie-red"
    Icon = AlertTriangle
    title = notification.alert_type
    subtitle = ""
    source = camera?.camera_name || ""
  } else if (notification.notification_type === "Mode Change") {
    bgTint = "bg-eddie-teal/5 border-eddie-teal/20"
    iconBg = "bg-eddie-teal/10"
    iconColor = "text-eddie-teal"
    Icon = RefreshCw
    title = `Mode Changed to ${site?.current_mode || "Standby"}`
    subtitle = ""
    source = site?.site_name || ""
  }

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 p-3 rounded-lg border transition-all",
        bgTint,
        needsAcknowledgment && "ring-2 ring-eddie-coral/50",
      )}
    >
      {needsAcknowledgment && (
        <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-eddie-coral opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-eddie-coral" />
        </span>
      )}

      <button onClick={onPress} className="flex items-start gap-3 flex-1 text-left min-w-0">
        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0", iconBg)}>
          <Icon className={cn("w-5 h-5", iconColor)} />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-eddie-graphite truncate">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
          {source && <p className="text-xs text-muted-foreground mt-0.5">{source}</p>}
          <p className="text-xs text-muted-foreground mt-1">{formatDateTime(notification.triggered_at)}</p>
          <p
            className={cn(
              "text-xs mt-1 font-medium",
              needsAcknowledgment ? "text-eddie-coral" : "text-muted-foreground",
            )}
          >
            {needsAcknowledgment ? "Needs Acknowledgment" : "Tap to view details"}
          </p>
        </div>
      </button>

      {showDismiss && onDismiss && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            onDismiss()
          }}
          className="p-2 rounded-full hover:bg-muted/50 transition-colors flex-shrink-0"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      )}
    </div>
  )
}
