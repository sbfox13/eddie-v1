"use client"

import { useParams } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { placeholderNotifications } from "@/lib/placeholder-data"
import { getCameraById, formatDateTime } from "@/lib/data-helpers"
import { AlertTriangle, RefreshCw, Newspaper, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function EventDetailPage() {
  return (
    <AppShell>
      <EventDetailContent />
    </AppShell>
  )
}

function EventDetailContent() {
  const params = useParams()
  const notificationId = params.id as string

  const notification = placeholderNotifications.find((n) => n.notification_id === notificationId)

  if (!notification) {
    return (
      <div className="px-4 py-4">
        <div className="bg-card rounded-xl shadow-sm border border-border/50 p-6 text-center">
          <p className="text-muted-foreground">Notification not found</p>
          <Link href="/events" className="text-eddie-ocean text-sm font-medium mt-2 inline-block">
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const camera = notification.camera_id ? getCameraById(notification.camera_id) : null

  let iconBg = "bg-eddie-ocean/10"
  let iconColor = "text-eddie-ocean"
  let Icon = Newspaper
  let title = "News from Eddie"

  if (notification.notification_type === "AI Alert") {
    iconBg = "bg-eddie-red/10"
    iconColor = "text-eddie-red"
    Icon = AlertTriangle
    title = notification.alert_type
  } else if (notification.notification_type === "Mode Change") {
    iconBg = "bg-eddie-teal/10"
    iconColor = "text-eddie-teal"
    Icon = RefreshCw
    title = "Mode Changed"
  }

  return (
    <div className="px-4 py-4">
      <Link href="/events" className="inline-flex items-center gap-1 text-sm text-eddie-ocean font-medium mb-4">
        <ArrowLeft className="w-4 h-4" />
        Back to Events
      </Link>

      <div className="bg-card rounded-xl shadow-sm border border-border/50 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className={cn("w-12 h-12 rounded-full flex items-center justify-center", iconBg)}>
            <Icon className={cn("w-6 h-6", iconColor)} />
          </div>
          <div>
            <h1 className="font-heading text-xl text-eddie-graphite">{title}</h1>
            <p className="text-sm text-muted-foreground">{notification.notification_type}</p>
          </div>
        </div>

        <div className="space-y-3">
          {notification.headline && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Headline</p>
              <p className="text-sm text-eddie-graphite">{notification.headline}</p>
            </div>
          )}

          {camera && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Camera</p>
              <p className="text-sm text-eddie-graphite">{camera.camera_name}</p>
            </div>
          )}

          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Triggered At</p>
            <p className="text-sm text-eddie-graphite">{formatDateTime(notification.triggered_at)}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Status</p>
            <p
              className={cn(
                "text-sm font-medium",
                notification.acknowledged_at ? "text-eddie-teal" : "text-eddie-coral",
              )}
            >
              {notification.acknowledged_at ? "Acknowledged" : "Needs Acknowledgment"}
            </p>
          </div>

          {notification.acknowledged_at && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Acknowledged At</p>
              <p className="text-sm text-eddie-graphite">{formatDateTime(notification.acknowledged_at)}</p>
            </div>
          )}
        </div>

        {!notification.acknowledged_at && (
          <button className="w-full mt-6 py-3 bg-eddie-teal text-white font-medium rounded-lg active:scale-[0.98] transition-transform">
            Acknowledge
          </button>
        )}
      </div>
    </div>
  )
}
