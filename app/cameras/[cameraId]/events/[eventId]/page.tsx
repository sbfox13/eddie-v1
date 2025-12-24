"use client"

import { use } from "react"
import { AppShell } from "@/components/app-shell"
import { getCameraById, formatDateTime } from "@/lib/data-helpers"
import { placeholderNotifications } from "@/lib/placeholder-data"
import { ArrowLeft, AlertTriangle, Bell, Newspaper } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

function EventDetailContent({ cameraId, eventId }: { cameraId: string; eventId: string }) {
  const camera = getCameraById(cameraId)
  const event = placeholderNotifications.find((n) => n.notification_id === eventId)

  if (!camera || !event) {
    return (
      <div className="px-4 py-4">
        <p className="text-muted-foreground">Event not found</p>
      </div>
    )
  }

  const typeConfig = {
    "AI Alert": { icon: AlertTriangle, color: "text-eddie-coral", bg: "bg-eddie-coral/10" },
    "Mode Change": { icon: Bell, color: "text-eddie-teal", bg: "bg-eddie-teal/10" },
    News: { icon: Newspaper, color: "text-eddie-ocean", bg: "bg-eddie-ocean/10" },
  }

  const config = typeConfig[event.notification_type]
  const Icon = config.icon

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href={`/cameras/${cameraId}/live`}>
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div>
          <h1 className="font-heading text-lg text-eddie-graphite">Event Details</h1>
          <p className="text-sm text-muted-foreground">{camera.camera_name}</p>
        </div>
      </div>

      {/* Event card */}
      <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
        <div className={`px-4 py-4 ${config.bg}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${config.color}`} />
            </div>
            <div>
              <p className={`font-heading text-base ${config.color}`}>{event.notification_type}</p>
              {event.notification_type === "AI Alert" && (
                <p className="text-sm text-eddie-graphite font-medium">{event.alert_type}</p>
              )}
            </div>
          </div>
        </div>
        <div className="divide-y divide-border/50">
          <div className="flex justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Notification ID</span>
            <span className="text-sm font-mono text-eddie-graphite">{event.notification_id}</span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Alert Type</span>
            <span className="text-sm text-eddie-graphite">{event.alert_type}</span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Triggered</span>
            <span className="text-sm text-eddie-graphite">{formatDateTime(event.triggered_at)}</span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Acknowledged</span>
            <span className="text-sm text-eddie-graphite">
              {event.acknowledged_at ? formatDateTime(event.acknowledged_at) : "Not yet"}
            </span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Camera</span>
            <span className="text-sm text-eddie-graphite">{camera.camera_name}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CameraEventDetailPage({
  params,
}: {
  params: Promise<{ cameraId: string; eventId: string }>
}) {
  const resolvedParams = use(params)
  return (
    <AppShell>
      <EventDetailContent cameraId={resolvedParams.cameraId} eventId={resolvedParams.eventId} />
    </AppShell>
  )
}
