"use client"

import type React from "react"
import { use } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { useNotifications } from "@/contexts/notifications-context"
import { AlertTriangle, Play, Eye, Check, Clock, MapPin, Camera, User, Users } from "lucide-react"
import { getCameraById, getSiteById, getUserById } from "@/lib/data-helpers"
import { formatDateTime } from "@/lib/format"
import { cn } from "@/lib/utils"

// Placeholder recipients
const PLACEHOLDER_RECIPIENTS = [
  { name: "Michael Anderson", seen: true, seenAt: "2024-06-15T14:31:00Z" },
  { name: "Sarah Anderson", seen: true, seenAt: "2024-06-15T14:32:00Z" },
  { name: "Jake Anderson", seen: false, seenAt: null },
  { name: "Emma Anderson", seen: false, seenAt: null },
]

export default function AlertDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <AppShell>
      <AlertDetailContent notificationId={id} />
    </AppShell>
  )
}

function AlertDetailContent({ notificationId }: { notificationId: string }) {
  const router = useRouter()
  const { notifications, acknowledgeNotification, getNotificationById } = useNotifications()

  const notification = getNotificationById(notificationId)

  if (!notification || notification.notification_type !== "AI Alert") {
    return (
      <div className="flex flex-col h-full">
        <Breadcrumb label="Events" backHref="/events" />
        <div className="flex flex-col items-center justify-center flex-1 p-4">
          <AlertTriangle className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-heading text-lg text-eddie-graphite mb-2">Alert Not Found</h2>
          <p className="text-sm text-muted-foreground mb-4">This alert may have been removed.</p>
          <button
            onClick={() => router.push("/events")}
            className="px-4 py-2 bg-eddie-ocean text-white rounded-lg text-sm font-medium"
          >
            Go to Events
          </button>
        </div>
      </div>
    )
  }

  const camera = getCameraById(notification.camera_id)
  const site = getSiteById(notification.site_id)
  const acknowledgedBy = notification.acknowledged_by ? getUserById(notification.acknowledged_by) : null

  const needsAcknowledgment = notification.acknowledged_at === null

  // Get a deterministic detection type based on alert_type
  const getDetectionType = () => {
    if (notification.alert_type === "Possible Drowning") return "Possible Drowning"
    if (notification.alert_type === "CPR in Progress") return "CPR in Progress"
    const prefix = notification.alert_type.replace("Unauthorized Access – ", "")
    const distances = ["In pool", "3ft", "5ft", "10ft"]
    const idx = notification.notification_id.charCodeAt(notification.notification_id.length - 1) % 4
    return `${prefix} – ${distances[idx]}`
  }

  const handleAcknowledge = () => {
    acknowledgeNotification(notificationId)
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Events" backHref="/events" />

      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="bg-eddie-red/10 rounded-xl p-4 border border-eddie-red/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-full bg-eddie-red/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-eddie-red" />
            </div>
            <div>
              <h1 className="font-heading text-lg text-eddie-graphite">Alert Details</h1>
              <p className="text-eddie-red font-semibold">{notification.alert_type}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDateTime(notification.triggered_at)}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pb-24 space-y-4">
        {/* Camera Preview */}
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <div className="aspect-video bg-eddie-graphite/10 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <Camera className="w-12 h-12 text-muted-foreground/50" />
            <div className="absolute bottom-3 left-3">
              <p className="text-white text-sm font-medium">{camera?.camera_name || "Camera"}</p>
              <p className="text-white/70 text-xs">{site?.site_name}</p>
            </div>
          </div>
          <div className="p-3">
            <button
              onClick={() => {
                if (camera) {
                  router.push(`/cameras/${camera.camera_id}/live`)
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-eddie-ocean text-white rounded-lg text-sm font-medium active:scale-[0.98] transition-transform"
            >
              <Eye className="w-4 h-4" />
              View Live
            </button>
          </div>
        </div>

        {/* Playback Button */}
        <button
          onClick={() => router.push(`/events/alert/${notificationId}/playback`)}
          className="w-full flex items-center justify-center gap-2 py-4 bg-eddie-graphite text-white rounded-xl text-base font-semibold active:scale-[0.98] transition-transform"
        >
          <Play className="w-5 h-5" />
          View Playback
        </button>

        {/* Details Section */}
        <div className="bg-card rounded-xl border border-border/50">
          <div className="px-4 py-3 border-b border-border/50">
            <h2 className="font-heading text-base text-eddie-graphite">Details</h2>
          </div>

          <div className="divide-y divide-border/50">
            <DetailRow icon={<AlertTriangle className="w-4 h-4" />} label="Detection Type" value={getDetectionType()} />
            <DetailRow icon={<MapPin className="w-4 h-4" />} label="Location Name" value={site?.site_name || "—"} />
            <DetailRow icon={<Camera className="w-4 h-4" />} label="Camera Name" value={camera?.camera_name || "—"} />
            <DetailRow
              icon={<Check className="w-4 h-4" />}
              label="Alert Status"
              value={needsAcknowledgment ? "Not Acknowledged" : "Acknowledged"}
              valueClassName={needsAcknowledgment ? "text-eddie-coral" : "text-eddie-teal"}
            />
            <DetailRow
              icon={<User className="w-4 h-4" />}
              label="Acknowledged By"
              value={acknowledgedBy ? `${acknowledgedBy.first_name} ${acknowledgedBy.last_name}` : "—"}
            />
            {notification.acknowledged_at && (
              <DetailRow
                icon={<Clock className="w-4 h-4" />}
                label="Acknowledged At"
                value={formatDateTime(notification.acknowledged_at)}
              />
            )}
          </div>
        </div>

        {/* Alert Recipients */}
        <div className="bg-card rounded-xl border border-border/50">
          <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-heading text-base text-eddie-graphite">Alert Recipients</h2>
          </div>

          <div className="divide-y divide-border/50">
            {PLACEHOLDER_RECIPIENTS.map((recipient, idx) => (
              <div key={idx} className="px-4 py-3 flex items-center justify-between">
                <span className="text-sm text-eddie-graphite">{recipient.name}</span>
                <div className="flex items-center gap-2">
                  {recipient.seen ? (
                    <>
                      <span className="text-xs text-eddie-teal font-medium">Seen</span>
                      <span className="text-xs text-muted-foreground">{formatDateTime(recipient.seenAt!)}</span>
                    </>
                  ) : (
                    <span className="text-xs text-muted-foreground">Not seen</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Acknowledge Button - Fixed at bottom */}
      {needsAcknowledgment && (
        <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
          <button
            onClick={handleAcknowledge}
            className="w-full py-4 bg-eddie-coral text-white rounded-xl text-base font-semibold active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
          >
            <Check className="w-5 h-5" />
            Acknowledge Alert
          </button>
        </div>
      )}
    </div>
  )
}

function DetailRow({
  icon,
  label,
  value,
  valueClassName,
}: {
  icon: React.ReactNode
  label: string
  value: string
  valueClassName?: string
}) {
  return (
    <div className="px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className={cn("text-sm font-medium text-eddie-graphite", valueClassName)}>{value}</span>
    </div>
  )
}
