"use client"

import type React from "react"
import { use } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { useNotifications } from "@/contexts/notifications-context"
import { RefreshCw, MapPin, Camera, User, Clock, ArrowRight } from "lucide-react"
import { formatDateTime } from "@/lib/format"
import { getSiteById, getCamerasForSite, getUserById } from "@/lib/data-helpers"
import type { SiteMode } from "@/lib/types"

const MODE_CHANGE_DATA: Record<
  string,
  { previousMode: SiteMode; newMode: SiteMode; changedBy: string; modeSource: string }
> = {
  notif_008: { previousMode: "Standby", newMode: "Swim", changedBy: "usr_001", modeSource: "Manual" },
  notif_009: { previousMode: "Off", newMode: "Standby", changedBy: "usr_002", modeSource: "Schedule" },
  notif_010: { previousMode: "Swim", newMode: "Off", changedBy: "usr_001", modeSource: "Manual" },
  notif_011: { previousMode: "Standby", newMode: "Swim", changedBy: "Automation", modeSource: "Automation" },
}

export default function ModeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <AppShell>
      <ModeDetailContent notificationId={id} />
    </AppShell>
  )
}

function ModeDetailContent({ notificationId }: { notificationId: string }) {
  const router = useRouter()
  const { getNotificationById } = useNotifications()

  const notification = getNotificationById(notificationId)

  if (!notification || notification.notification_type !== "Mode Change") {
    return (
      <div className="flex flex-col h-full">
        <Breadcrumb label="Events" backHref="/events" />
        <div className="flex flex-col items-center justify-center flex-1 p-4">
          <RefreshCw className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-heading text-lg text-eddie-graphite mb-2">Mode Change Not Found</h2>
          <p className="text-sm text-muted-foreground mb-4">This event may have been removed.</p>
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

  const site = getSiteById(notification.site_id)
  const cameras = getCamerasForSite(notification.site_id)
  const modeData = MODE_CHANGE_DATA[notificationId] || {
    previousMode: "Standby" as SiteMode,
    newMode: "Swim" as SiteMode,
    changedBy: "usr_001",
    modeSource: "Manual",
  }

  const changedByUser = modeData.changedBy === "Automation" ? null : getUserById(modeData.changedBy)
  const changedByName = changedByUser ? `${changedByUser.first_name} ${changedByUser.last_name}` : "Automation"

  const getModeColor = (mode: SiteMode) => {
    switch (mode) {
      case "Swim":
        return "bg-eddie-teal text-white"
      case "Standby":
        return "bg-amber-500 text-white"
      case "Off":
        return "bg-eddie-graphite text-white"
    }
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Events" backHref="/events" />

      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="bg-eddie-teal/10 rounded-xl p-4 border border-eddie-teal/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-eddie-teal/20 flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-eddie-teal" />
            </div>
            <div>
              <h1 className="font-heading text-lg text-eddie-graphite">Mode Changed to {modeData.newMode}</h1>
            </div>
          </div>

          {/* Mode Transition Visual */}
          <div className="flex items-center justify-center gap-3 py-3">
            <span className={`px-4 py-2 rounded-lg font-medium text-sm ${getModeColor(modeData.previousMode)}`}>
              {modeData.previousMode}
            </span>
            <ArrowRight className="w-5 h-5 text-muted-foreground" />
            <span className={`px-4 py-2 rounded-lg font-medium text-sm ${getModeColor(modeData.newMode)}`}>
              {modeData.newMode}
            </span>
          </div>

          <p className="text-sm text-muted-foreground flex items-center gap-1.5 justify-center">
            <Clock className="w-4 h-4" />
            {formatDateTime(notification.triggered_at)}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pb-6 space-y-4">
        {/* Details Section */}
        <div className="bg-card rounded-xl border border-border/50">
          <div className="px-4 py-3 border-b border-border/50">
            <h2 className="font-heading text-base text-eddie-graphite">Details</h2>
          </div>

          <div className="divide-y divide-border/50">
            <DetailRow icon={<RefreshCw className="w-4 h-4" />} label="Previous Mode" value={modeData.previousMode} />
            <DetailRow icon={<RefreshCw className="w-4 h-4" />} label="New Mode" value={modeData.newMode} />
            <DetailRow icon={<MapPin className="w-4 h-4" />} label="Location" value={site?.site_name || "—"} />
            <DetailRow icon={<User className="w-4 h-4" />} label="Changed By" value={changedByName} />
            <DetailRow icon={<Clock className="w-4 h-4" />} label="Mode Source" value={modeData.modeSource} />
          </div>
        </div>

        {/* Cameras Section */}
        <div className="bg-card rounded-xl border border-border/50">
          <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2">
            <Camera className="w-4 h-4 text-muted-foreground" />
            <h2 className="font-heading text-base text-eddie-graphite">Cameras at {site?.site_name}</h2>
          </div>

          <div className="divide-y divide-border/50">
            {cameras.length > 0 ? (
              cameras.map((camera) => (
                <div key={camera.camera_id} className="px-4 py-3 flex items-center justify-between">
                  <span className="text-sm text-eddie-graphite">{camera.camera_name}</span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      camera.online_status === "Online"
                        ? "bg-eddie-teal/10 text-eddie-teal"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {camera.online_status}
                  </span>
                </div>
              ))
            ) : (
              <div className="px-4 py-6 text-center text-sm text-muted-foreground">No cameras at this site</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2 text-muted-foreground">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-sm font-medium text-eddie-graphite">{value}</span>
    </div>
  )
}
