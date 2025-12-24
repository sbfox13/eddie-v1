"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { useSite } from "@/contexts/site-context"
import { useNotifications } from "@/contexts/notifications-context"
import { NotificationCard } from "@/components/notification-card"
import { ChevronRight, Activity, BookOpen, Bell } from "lucide-react"
import { getCamerasForSite } from "@/lib/data-helpers"
import type { SiteMode } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function OverviewPage() {
  return (
    <AppShell>
      <OverviewContent />
    </AppShell>
  )
}

function OverviewContent() {
  const router = useRouter()
  const { currentSite } = useSite()
  const { notifications } = useNotifications()

  const [siteModes, setSiteModes] = useState<Record<string, SiteMode>>({})
  const [modeToast, setModeToast] = useState<string | null>(null)
  const [hiddenNotifications, setHiddenNotifications] = useState<Record<string, Set<string>>>({})

  // Initialize mode from site data
  useEffect(() => {
    if (!siteModes[currentSite.site_id]) {
      setSiteModes((prev) => ({
        ...prev,
        [currentSite.site_id]: currentSite.current_mode,
      }))
    }
  }, [currentSite.site_id, currentSite.current_mode, siteModes])

  const currentMode = siteModes[currentSite.site_id] || currentSite.current_mode
  const cameras = getCamerasForSite(currentSite.site_id)

  const siteNotifications = notifications
    .filter((n) => n.site_id === currentSite.site_id)
    .sort((a, b) => new Date(b.triggered_at).getTime() - new Date(a.triggered_at).getTime())
    .slice(0, 3)

  // Filter out hidden notifications for this site
  const hiddenSet = hiddenNotifications[currentSite.site_id] || new Set()
  const visibleNotifications = siteNotifications.filter((n) => !hiddenSet.has(n.notification_id))

  const hasOfflineCamera = cameras.some((c) => c.online_status === "Offline")
  const hasCoveredLens = cameras.some((c) => c.lens_status === "Covered")

  let systemStatus: "Online" | "Offline" | "Error" = "Online"
  let statusColor = "bg-eddie-teal"
  let statusTextColor = "text-white"

  if (hasOfflineCamera) {
    systemStatus = "Offline"
    statusColor = "bg-muted"
    statusTextColor = "text-muted-foreground"
  }
  if (hasCoveredLens) {
    systemStatus = "Error"
    statusColor = "bg-eddie-coral"
    statusTextColor = "text-white"
  }

  const handleModeChange = (mode: SiteMode) => {
    setSiteModes((prev) => ({
      ...prev,
      [currentSite.site_id]: mode,
    }))
    setModeToast(`Mode set to ${mode}`)
    setTimeout(() => setModeToast(null), 2000)
  }

  const hideNotification = (notificationId: string) => {
    setHiddenNotifications((prev) => {
      const siteSet = new Set(prev[currentSite.site_id] || [])
      siteSet.add(notificationId)
      return { ...prev, [currentSite.site_id]: siteSet }
    })
  }

  const clearAllNotifications = () => {
    setHiddenNotifications((prev) => {
      const siteSet = new Set(prev[currentSite.site_id] || [])
      visibleNotifications.forEach((n) => siteSet.add(n.notification_id))
      return { ...prev, [currentSite.site_id]: siteSet }
    })
  }

  const handleNotificationTap = (notification: (typeof notifications)[0]) => {
    if (notification.notification_type === "AI Alert") {
      router.push(`/events/alert/${notification.notification_id}`)
    } else if (notification.notification_type === "Mode Change") {
      router.push(`/events/mode/${notification.notification_id}`)
    } else {
      router.push(`/events/news/${notification.notification_id}`)
    }
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* System Status Card */}
      <button
        onClick={() => router.push("/system-status")}
        className="w-full bg-card rounded-xl shadow-sm border border-border/50 p-4 text-left active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <Activity className="w-5 h-5 text-eddie-ocean" />
              </div>
              <div>
                <h2 className="font-heading text-lg text-eddie-graphite">System Status</h2>
                <span
                  className={cn(
                    "inline-flex px-2 py-0.5 rounded-full text-xs font-medium mt-1",
                    statusColor,
                    statusTextColor,
                  )}
                >
                  Overall {systemStatus}
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              View camera health, lens status, and AI status for this site.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        </div>
      </button>

      {/* Learning Center Card */}
      <button
        onClick={() => router.push("/learning-center")}
        className="w-full bg-card rounded-xl shadow-sm border border-border/50 p-4 text-left active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-eddie-teal/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-eddie-teal" />
              </div>
              <h2 className="font-heading text-lg text-eddie-graphite">Learning Center</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Guides, safety education, CPR and first aid, and video tutorials.
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        </div>
      </button>

      {/* Modes Section */}
      <section className="bg-card rounded-xl shadow-sm border border-border/50 p-4">
        <div className="mb-3">
          <h2 className="font-heading text-base text-eddie-graphite">Modes</h2>
          <p className="text-xs text-muted-foreground mt-0.5">One mode active per site.</p>
        </div>

        <div className="flex gap-2 mb-3">
          {(["Standby", "Swim", "Off"] as SiteMode[]).map((mode) => {
            const isActive = currentMode === mode
            let activeColor = "bg-amber-500 text-white"

            if (mode === "Swim") activeColor = "bg-eddie-teal text-white"
            if (mode === "Off") activeColor = "bg-eddie-graphite text-white"

            return (
              <button
                key={mode}
                onClick={() => handleModeChange(mode)}
                className={cn(
                  "flex-1 py-3 rounded-lg font-medium text-sm transition-all",
                  isActive ? activeColor : "bg-muted text-muted-foreground hover:bg-muted/80",
                )}
              >
                {mode}
              </button>
            )
          })}
        </div>

        {modeToast && (
          <div className="text-center text-sm text-eddie-teal font-medium py-1 bg-eddie-teal/10 rounded-lg mb-3">
            {modeToast}
          </div>
        )}

        <div className="text-xs text-muted-foreground space-y-1">
          <p>
            <span className="font-medium">Standby:</span> Detects unauthorized pool area access.
          </p>
          <p>
            <span className="font-medium">Swim:</span> Active monitoring during authorized swimming.
          </p>
          <p>
            <span className="font-medium">Off:</span> All AI monitoring disabled.
          </p>
        </div>
      </section>

      {/* Recent Notifications Section */}
      <section className="bg-card rounded-xl shadow-sm border border-border/50">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div>
            <h2 className="font-heading text-base text-eddie-graphite">Recent Notifications</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Newest events for this site.</p>
          </div>
          {visibleNotifications.length > 0 && (
            <button
              onClick={clearAllNotifications}
              className="text-xs text-eddie-ocean font-medium px-2 py-1 rounded hover:bg-eddie-ocean/10 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="px-4 pb-4">
          {visibleNotifications.length > 0 ? (
            <div className="space-y-2">
              {visibleNotifications.map((notification) => (
                <NotificationCard
                  key={notification.notification_id}
                  notification={notification}
                  showDismiss={true}
                  onDismiss={() => hideNotification(notification.notification_id)}
                  onPress={() => handleNotificationTap(notification)}
                />
              ))}
            </div>
          ) : (
            <div className="h-20 rounded-lg bg-muted/50 flex items-center justify-center">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bell className="w-5 h-5" />
                <span className="text-sm font-medium">No recent notifications</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
