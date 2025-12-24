"use client"

import { AppShell } from "@/components/app-shell"
import { useSite } from "@/contexts/site-context"
import { getCamerasForSite } from "@/lib/data-helpers"
import { formatDateTime } from "@/lib/format"
import { Camera, Wifi, WifiOff, EyeOff, ChevronRight, HelpCircle, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

function CamerasContent() {
  const { currentSite } = useSite()
  const cameras = getCamerasForSite(currentSite.site_id)

  const onlineCount = cameras.filter((c) => c.online_status === "Online").length
  const offlineCount = cameras.filter((c) => c.online_status === "Offline").length
  const lensCoveredCount = cameras.filter((c) => c.lens_status === "Covered").length

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Page header */}
      <div>
        <h1 className="font-heading text-xl text-eddie-graphite">Cameras</h1>
        <p className="text-sm text-muted-foreground">Live view and quick access for this site.</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-card rounded-xl p-3 border border-border/50 shadow-sm text-center">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-lg font-semibold text-eddie-graphite">{cameras.length}</p>
        </div>
        <div className="bg-card rounded-xl p-3 border border-border/50 shadow-sm text-center">
          <p className="text-xs text-muted-foreground">Online</p>
          <p className="text-lg font-semibold text-eddie-teal">{onlineCount}</p>
        </div>
        <div className="bg-card rounded-xl p-3 border border-border/50 shadow-sm text-center">
          <p className="text-xs text-muted-foreground">Offline</p>
          <p className="text-lg font-semibold text-eddie-coral">{offlineCount}</p>
        </div>
        <div className="bg-card rounded-xl p-3 border border-border/50 shadow-sm text-center">
          <p className="text-xs text-muted-foreground">Lens</p>
          <p className="text-lg font-semibold text-amber-500">{lensCoveredCount}</p>
        </div>
      </div>

      {/* Camera list or empty state */}
      {cameras.length === 0 ? (
        <div className="bg-card rounded-xl p-6 border border-border/50 shadow-sm text-center">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Camera className="w-7 h-7 text-muted-foreground" />
          </div>
          <h3 className="font-heading text-base text-eddie-graphite mb-1">No cameras at this site</h3>
          <p className="text-sm text-muted-foreground mb-4">Add a camera to enable live monitoring.</p>
          <Button asChild className="bg-eddie-ocean hover:bg-eddie-ocean/90">
            <Link href="/cameras/add">
              <Plus className="w-4 h-4 mr-2" />
              Add Camera
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {cameras.map((camera) => (
            <div
              key={camera.camera_id}
              className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden"
            >
              {/* Top row: name and status pills */}
              <div className="flex items-center justify-between p-4 pb-2">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-eddie-ocean" />
                  <span className="font-heading text-base text-eddie-graphite">{camera.camera_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {camera.lens_status === "Covered" && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                      <EyeOff className="w-3 h-3" />
                      Lens Covered
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                      camera.online_status === "Online"
                        ? "bg-eddie-teal/10 text-eddie-teal"
                        : "bg-eddie-coral/10 text-eddie-coral"
                    }`}
                  >
                    {camera.online_status === "Online" ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                    {camera.online_status}
                  </span>
                </div>
              </div>

              {/* Live thumbnail area */}
              <div className="relative mx-4 aspect-video rounded-lg bg-gradient-to-br from-eddie-graphite/5 via-eddie-graphite/10 to-eddie-graphite/15 overflow-hidden">
                {/* Last frame label */}
                <div className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm rounded px-2 py-1">
                  <span className="text-xs text-white">Last frame: {formatDateTime(camera.last_seen_at)}</span>
                </div>
                {/* View Live button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium shadow-lg px-6 py-3 h-auto text-base"
                  >
                    <Link href={`/cameras/${camera.camera_id}/live`}>View Live</Link>
                  </Button>
                </div>
              </div>

              {/* Secondary actions row */}
              <div className="flex gap-2 px-4 pt-3">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1 border-eddie-ocean/30 text-eddie-ocean hover:bg-eddie-ocean/5 bg-transparent"
                >
                  <Link href={`/settings/locations/${currentSite.site_id}/cameras/${camera.camera_id}`}>Edit</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="flex-1 border-eddie-teal/30 text-eddie-teal hover:bg-eddie-teal/5 bg-transparent"
                >
                  <Link href={`/cameras/${camera.camera_id}/details`}>Details</Link>
                </Button>
              </div>

              {/* Metadata row */}
              <div className="grid grid-cols-3 gap-2 px-4 py-3 mt-2 bg-muted/30 text-xs text-muted-foreground">
                <div>
                  <span className="font-medium">AI:</span> v{camera.ai_model_version}
                </div>
                <div>
                  <span className="font-medium">FW:</span> v{camera.firmware_version}
                </div>
                <div>
                  <span className="font-medium">Seen:</span> {formatDateTime(camera.last_seen_at)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Help and Support button card */}
      <Link
        href="/cameras/help"
        className="flex items-center justify-between bg-card rounded-xl p-4 border border-border/50 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-eddie-ocean" />
          </div>
          <div>
            <p className="font-heading text-sm text-eddie-graphite">Help and Support</p>
            <p className="text-xs text-muted-foreground">Troubleshooting, FAQ, and contact options.</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </Link>
    </div>
  )
}

export default function CamerasPage() {
  return (
    <AppShell>
      <CamerasContent />
    </AppShell>
  )
}
