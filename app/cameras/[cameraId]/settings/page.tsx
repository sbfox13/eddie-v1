"use client"

import { use } from "react"
import { AppShell } from "@/components/app-shell"
import { getCameraById } from "@/lib/data-helpers"
import { ArrowLeft, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

function CameraSettingsContent({ cameraId }: { cameraId: string }) {
  const camera = getCameraById(cameraId)

  if (!camera) {
    return (
      <div className="px-4 py-4">
        <p className="text-muted-foreground">Camera not found</p>
      </div>
    )
  }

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
          <h1 className="font-heading text-lg text-eddie-graphite">Camera Settings</h1>
          <p className="text-sm text-muted-foreground">{camera.camera_name}</p>
        </div>
      </div>

      {/* Placeholder container */}
      <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6">
        <div className="flex flex-col items-center justify-center py-8">
          <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
            <Camera className="w-7 h-7 text-muted-foreground" />
          </div>
          <h3 className="font-heading text-base text-eddie-graphite mb-2">Camera Settings</h3>
          <p className="text-sm text-muted-foreground text-center max-w-xs">
            Camera configuration options will be available here. You can edit camera name, adjust settings, and manage
            camera preferences.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function CameraSettingsPage({ params }: { params: Promise<{ cameraId: string }> }) {
  const resolvedParams = use(params)
  return (
    <AppShell>
      <CameraSettingsContent cameraId={resolvedParams.cameraId} />
    </AppShell>
  )
}
