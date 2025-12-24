"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Shield, Waves, Power, ChevronRight } from "lucide-react"

function ModesContent() {
  const modes = [
    {
      id: "standby",
      title: "Standby Mode",
      description: "Active monitoring with prevention alerts",
      icon: Shield,
      href: "/settings/modes/standby",
      color: "ocean",
    },
    {
      id: "swim",
      title: "Swim Mode",
      description: "Monitoring during supervised swimming",
      icon: Waves,
      href: "/settings/modes/swim",
      color: "surf",
    },
    {
      id: "off",
      title: "Off Mode",
      description: "Schedule planned downtime",
      icon: Power,
      href: "/settings/modes/off",
      color: "muted-foreground",
    },
  ]

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Mode Settings</h1>
          <p className="text-sm text-muted-foreground">These apply across all sites</p>
        </div>
      </div>

      {/* Mode Cards */}
      <SectionCard>
        <div className="space-y-3">
          {modes.map((mode) => (
            <Link
              key={mode.id}
              href={mode.href}
              className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border/30 active:bg-muted"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  mode.color === "ocean" ? "bg-ocean/10" : mode.color === "surf" ? "bg-surf/10" : "bg-muted"
                }`}
              >
                <mode.icon
                  className={`w-6 h-6 ${
                    mode.color === "ocean"
                      ? "text-ocean"
                      : mode.color === "surf"
                        ? "text-surf"
                        : "text-muted-foreground"
                  }`}
                />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{mode.title}</p>
                <p className="text-sm text-muted-foreground">{mode.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}

export default function ModesPage() {
  return (
    <AppShell>
      <ModesContent />
    </AppShell>
  )
}
