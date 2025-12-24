"use client"

import { AppShell } from "@/components/app-shell"
import { ArrowLeft, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AddCameraPage() {
  return (
    <AppShell>
      <div className="px-4 py-4 space-y-4">
        {/* Page header */}
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/cameras">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-heading text-lg text-eddie-graphite">Add Camera</h1>
            <p className="text-sm text-muted-foreground">Set up a new camera for this site</p>
          </div>
        </div>

        {/* Placeholder container */}
        <div className="bg-card rounded-xl border border-border/50 shadow-sm p-6">
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
              <Camera className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="font-heading text-base text-eddie-graphite mb-2">Add New Camera</h3>
            <p className="text-sm text-muted-foreground text-center max-w-xs">
              Camera setup and pairing functionality will be available here. You'll be able to connect new cameras to
              this site.
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
