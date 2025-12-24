"use client"

import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { useSite } from "@/contexts/site-context"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Camera, QrCode } from "lucide-react"

export default function AddCameraPage() {
  return (
    <AppShell>
      <AddCameraContent />
    </AppShell>
  )
}

function AddCameraContent() {
  const router = useRouter()
  const { currentSite } = useSite()

  return (
    <div className="flex flex-col min-h-full">
      {/* Back button row */}
      <div className="px-4 py-3 border-b border-border/50">
        <button
          onClick={() => router.push("/system-status")}
          className="flex items-center gap-2 text-eddie-ocean font-medium min-h-[44px]"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>System Status</span>
        </button>
      </div>

      {/* Page header */}
      <div className="px-4 py-4">
        <h1 className="font-heading text-2xl text-eddie-graphite">Add Camera</h1>
        <p className="text-sm text-muted-foreground mt-1">{currentSite.site_name}</p>
      </div>

      {/* Placeholder content */}
      <div className="flex-1 px-4 pb-6">
        <div className="bg-card rounded-xl shadow-sm border border-border/50 p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-eddie-ocean/10 flex items-center justify-center mx-auto mb-4">
            <Camera className="w-10 h-10 text-eddie-ocean" />
          </div>
          <h2 className="font-heading text-xl text-eddie-graphite mb-2">Add a New Camera</h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
            The full camera setup flow will be available soon. You'll be able to scan a QR code or enter your camera's
            serial number to get started.
          </p>
          <div className="flex flex-col gap-3 max-w-xs mx-auto">
            <Button disabled className="bg-eddie-ocean hover:bg-eddie-ocean/90 text-white min-h-[44px] opacity-50">
              <QrCode className="w-4 h-4 mr-2" />
              Scan QR Code
            </Button>
            <Button variant="outline" disabled className="min-h-[44px] opacity-50 bg-transparent">
              Enter Serial Number
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
