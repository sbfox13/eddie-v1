"use client"

import { use, useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { useNotifications } from "@/contexts/notifications-context"
import { getCameraById } from "@/lib/data-helpers"
import { formatDateTime } from "@/lib/format"
import {
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  Camera,
  Lightbulb,
  Mic,
  Phone,
  RefreshCw,
  AlertTriangle,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

// UI only placeholder - Camera Live View
// Backend integration: Will connect to camera streaming service and real-time events

function LiveViewContent({ cameraId }: { cameraId: string }) {
  const router = useRouter()
  const { notifications } = useNotifications()
  const camera = getCameraById(cameraId)

  const recentEvents = notifications
    .filter((n) => n.camera_id === cameraId)
    .sort((a, b) => new Date(b.triggered_at).getTime() - new Date(a.triggered_at).getTime())
    .slice(0, 2)

  const [isMuted, setIsMuted] = useState(true)
  const [showToast, setShowToast] = useState<string | null>(null)
  const [isRetrying, setIsRetrying] = useState(false)
  const [show911Modal, setShow911Modal] = useState(false)

  const handleFeatureClick = (feature: string) => {
    if (feature === "Mute") {
      setIsMuted(!isMuted)
      return
    }
    setShowToast(`${feature} feature coming soon`)
    setTimeout(() => setShowToast(null), 2000)
  }

  const handleRetry = () => {
    setIsRetrying(true)
    setTimeout(() => setIsRetrying(false), 1500)
  }

  const handleEventTap = (event: (typeof notifications)[0]) => {
    if (event.notification_type === "AI Alert") {
      router.push(`/events/alert/${event.notification_id}`)
    } else if (event.notification_type === "Mode Change") {
      router.push(`/events/mode/${event.notification_id}`)
    } else {
      router.push(`/events/news/${event.notification_id}`)
    }
  }

  if (!camera) {
    return (
      <div className="px-4 py-4">
        <Breadcrumb label="Cameras" backHref="/cameras" />
        <p className="text-muted-foreground mt-4">Camera not found</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Cameras" backHref="/cameras" />

      <div className="px-4 py-4 space-y-4">
        {/* Toast notification */}
        {showToast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-eddie-graphite text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm">
            {showToast}
          </div>
        )}

        {/* Page title row */}
        <div>
          <h1 className="font-heading text-lg text-eddie-graphite">Live View</h1>
          <p className="text-sm text-muted-foreground">{camera.camera_name}</p>
        </div>

        {/* Video placeholder */}
        <div className="relative aspect-video rounded-xl bg-gradient-to-br from-eddie-graphite/10 via-eddie-graphite/15 to-eddie-graphite/20 overflow-hidden shadow-sm">
          {/* Status badge */}
          <div className="absolute top-3 right-3">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                camera.online_status === "Online" ? "bg-eddie-teal/90 text-white" : "bg-eddie-coral/90 text-white"
              }`}
            >
              {camera.online_status === "Online" ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              {camera.online_status}
            </span>
          </div>

          {/* Offline state */}
          {camera.online_status === "Offline" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40">
              <WifiOff className="w-12 h-12 text-white/70 mb-3" />
              <p className="text-white/90 font-medium mb-3">Camera Offline</p>
              <Button
                onClick={handleRetry}
                disabled={isRetrying}
                className="bg-white text-eddie-graphite hover:bg-white/90"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRetrying ? "animate-spin" : ""}`} />
                {isRetrying ? "Retrying..." : "Retry Connection"}
              </Button>
            </div>
          )}

          {/* Online state - simulated video */}
          {camera.online_status === "Online" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2 animate-pulse">
                  <Camera className="w-8 h-8 text-white/80" />
                </div>
                <p className="text-white/70 text-sm">Live stream placeholder</p>
              </div>
            </div>
          )}
        </div>

        {/* Quick actions row */}
        <div className="grid grid-cols-4 gap-3">
          <button
            onClick={() => handleFeatureClick("Mute")}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border shadow-sm transition-colors min-h-[80px] ${
              isMuted ? "bg-card border-border/50" : "bg-eddie-ocean/10 border-eddie-ocean/30"
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-6 h-6 text-muted-foreground mb-1" />
            ) : (
              <Volume2 className="w-6 h-6 text-eddie-ocean mb-1" />
            )}
            <span className="text-xs font-medium text-eddie-graphite">{isMuted ? "Unmute" : "Mute"}</span>
          </button>
          <button
            onClick={() => handleFeatureClick("Screenshot")}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border/50 shadow-sm min-h-[80px]"
          >
            <Camera className="w-6 h-6 text-muted-foreground mb-1" />
            <span className="text-xs font-medium text-eddie-graphite">Screenshot</span>
          </button>
          <button
            onClick={() => handleFeatureClick("Light")}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border/50 shadow-sm min-h-[80px]"
          >
            <Lightbulb className="w-6 h-6 text-muted-foreground mb-1" />
            <span className="text-xs font-medium text-eddie-graphite">Light</span>
          </button>
          <button
            onClick={() => handleFeatureClick("Talk")}
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border/50 shadow-sm min-h-[80px]"
          >
            <Mic className="w-6 h-6 text-muted-foreground mb-1" />
            <span className="text-xs font-medium text-eddie-graphite">Talk</span>
          </button>
        </div>

        {/* Safety quick access - Added confirmation modal */}
        <div className="bg-eddie-red/5 border border-eddie-red/20 rounded-xl p-4 shadow-sm">
          <div className="flex items-start gap-3 mb-3">
            <AlertTriangle className="w-5 h-5 text-eddie-red flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-heading text-base text-eddie-red">Emergency</h3>
              <p className="text-sm text-muted-foreground">If this is an emergency, call local emergency services.</p>
            </div>
          </div>
          <Button
            onClick={() => setShow911Modal(true)}
            className="w-full bg-eddie-red hover:bg-eddie-red/90 text-white font-semibold h-12 text-base"
          >
            <Phone className="w-5 h-5 mr-2" />
            Call 911
          </Button>
        </div>

        {/* Recent events from this camera */}
        <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-border/50">
            <h3 className="font-heading text-sm text-eddie-graphite">Recent events from this camera</h3>
          </div>
          {recentEvents.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <p className="text-sm text-muted-foreground">No recent events</p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {recentEvents.map((event) => {
                const needsAcknowledgment = event.notification_type === "AI Alert" && event.acknowledged_at === null
                return (
                  <button
                    key={event.notification_id}
                    onClick={() => handleEventTap(event)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            event.notification_type === "AI Alert"
                              ? "bg-eddie-coral"
                              : event.notification_type === "Mode Change"
                                ? "bg-eddie-teal"
                                : "bg-eddie-ocean"
                          }`}
                        />
                        {needsAcknowledgment && (
                          <span className="absolute inset-0 rounded-full bg-eddie-coral animate-ping opacity-75" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-eddie-graphite">
                          {event.notification_type === "AI Alert" ? event.alert_type : event.notification_type}
                        </p>
                        <p className="text-xs text-muted-foreground">{formatDateTime(event.triggered_at)}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {show911Modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h2 className="text-lg font-heading text-eddie-red">Call 911?</h2>
            <p className="text-sm text-muted-foreground">
              You are about to initiate an emergency call to 911. Only proceed if there is a real emergency at your pool
              or property.
            </p>
            <p className="text-xs text-muted-foreground">
              Note: This is a UI prototype. In the live app, this will connect to emergency services.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShow911Modal(false)} className="flex-1 h-12 rounded-xl">
                Cancel
              </Button>
              <Button
                onClick={() => setShow911Modal(false)}
                className="flex-1 h-12 rounded-xl bg-eddie-red hover:bg-eddie-red/90 text-white font-semibold"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 911
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function LiveViewPage({ params }: { params: Promise<{ cameraId: string }> }) {
  const resolvedParams = use(params)
  return (
    <AppShell>
      <LiveViewContent cameraId={resolvedParams.cameraId} />
    </AppShell>
  )
}
