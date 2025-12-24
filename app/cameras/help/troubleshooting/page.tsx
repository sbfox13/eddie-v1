"use client"

import { AppShell } from "@/components/app-shell"
import { ArrowLeft, Wifi, Camera, RefreshCw, AlertCircle, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function TroubleshootingPage() {
  const troubleshootingItems = [
    {
      title: "Camera Offline",
      description: "Steps to reconnect an offline camera",
      icon: Wifi,
      href: "/cameras/help/troubleshooting/camera-offline",
    },
    {
      title: "Lens Covered Warning",
      description: "How to clear lens obstructions",
      icon: Camera,
      href: "/cameras/help/troubleshooting/lens-covered",
    },
    {
      title: "Restart Camera",
      description: "Safe camera restart procedure",
      icon: RefreshCw,
      href: "/cameras/help/troubleshooting/restart-camera",
    },
    {
      title: "Connection Issues",
      description: "Network and connectivity troubleshooting",
      icon: AlertCircle,
      href: "/cameras/help/troubleshooting/connection-issues",
    },
  ]

  return (
    <AppShell>
      <div className="px-4 py-4 space-y-4">
        {/* Page header */}
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/cameras/help">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-heading text-lg text-eddie-graphite">Troubleshooting Tools</h1>
            <p className="text-sm text-muted-foreground">Diagnose and fix common issues</p>
          </div>
        </div>

        {/* Troubleshooting items */}
        <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
          <div className="divide-y divide-border/50">
            {troubleshootingItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="flex items-center justify-between w-full px-4 py-3 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-eddie-ocean" />
                  <div>
                    <p className="text-sm font-medium text-eddie-graphite">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
