"use client"

import { use } from "react"
import { AppShell } from "@/components/app-shell"
import { getCameraById, getSiteById, formatDateTime } from "@/lib/data-helpers"
import { ArrowLeft, Camera, Wifi, WifiOff, Eye, EyeOff, Cpu, HardDrive, Clock, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

function CameraDetailsContent({ cameraId }: { cameraId: string }) {
  const camera = getCameraById(cameraId)
  const site = camera ? getSiteById(camera.site_id) : null

  if (!camera) {
    return (
      <div className="px-4 py-4">
        <p className="text-muted-foreground">Camera not found</p>
      </div>
    )
  }

  const detailRows = [
    { label: "Camera ID", value: camera.camera_id, icon: Camera },
    { label: "Site", value: site?.site_name || "Unknown", icon: Camera },
    {
      label: "Online Status",
      value: camera.online_status,
      icon: camera.online_status === "Online" ? Wifi : WifiOff,
      color: camera.online_status === "Online" ? "text-eddie-teal" : "text-eddie-coral",
    },
    {
      label: "Lens Status",
      value: camera.lens_status,
      icon: camera.lens_status === "Clear" ? Eye : EyeOff,
      color: camera.lens_status === "Clear" ? "text-eddie-teal" : "text-amber-500",
    },
    { label: "Connection Type", value: camera.connection_type, icon: Wifi },
    { label: "Uptime", value: camera.uptime, icon: Clock },
    { label: "AI Model Version", value: `v${camera.ai_model_version}`, icon: Cpu },
    { label: "AI Status", value: camera.ai_status, icon: Activity },
    { label: "Firmware Version", value: `v${camera.firmware_version}`, icon: HardDrive },
    { label: "Last Seen", value: formatDateTime(camera.last_seen_at), icon: Clock },
  ]

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon" className="h-10 w-10">
          <Link href="/cameras">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        <div>
          <h1 className="font-heading text-lg text-eddie-graphite">Camera Details</h1>
          <p className="text-sm text-muted-foreground">{camera.camera_name}</p>
        </div>
      </div>

      {/* Details card */}
      <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
        <div className="divide-y divide-border/50">
          {detailRows.map((row, index) => (
            <div key={index} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <row.icon className={`w-4 h-4 ${row.color || "text-muted-foreground"}`} />
                <span className="text-sm text-muted-foreground">{row.label}</span>
              </div>
              <span className={`text-sm font-medium ${row.color || "text-eddie-graphite"}`}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function CameraDetailsPage({ params }: { params: Promise<{ cameraId: string }> }) {
  const resolvedParams = use(params)
  return (
    <AppShell>
      <CameraDetailsContent cameraId={resolvedParams.cameraId} />
    </AppShell>
  )
}
