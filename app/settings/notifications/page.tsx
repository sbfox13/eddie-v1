"use client"

import type React from "react"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Switch } from "@/components/ui/switch"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Bell, RefreshCw, Newspaper, AlertTriangle } from "lucide-react"

type NotificationCategory = {
  id: string
  title: string
  description: string
  icon: React.ElementType
  channels: { push: boolean; text: boolean; email: boolean }
}

function NotificationsContent() {
  const [categories, setCategories] = useState<NotificationCategory[]>([
    {
      id: "alerts",
      title: "Alerts",
      description: "AI-triggered safety alerts like unauthorized access or drowning detection",
      icon: Bell,
      channels: { push: true, text: true, email: true },
    },
    {
      id: "mode_changes",
      title: "Mode Changes",
      description: "Notifications when site modes change (Standby, Swim, Off)",
      icon: RefreshCw,
      channels: { push: true, text: false, email: false },
    },
    {
      id: "news",
      title: "News",
      description: "Product updates, tips, and announcements from Eddie",
      icon: Newspaper,
      channels: { push: true, text: false, email: true },
    },
    {
      id: "system_alerts",
      title: "System Alerts",
      description: "Camera offline, lens covered, and other system issues",
      icon: AlertTriangle,
      channels: { push: true, text: true, email: false },
    },
  ])

  const toggleChannel = (categoryId: string, channel: "push" | "text" | "email") => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              channels: { ...cat.channels, [channel]: !cat.channels[channel] },
            }
          : cat,
      ),
    )
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">My Notifications</h1>
          <p className="text-sm text-muted-foreground">Choose how you receive updates</p>
        </div>
      </div>

      {/* Categories */}
      {categories.map((category) => (
        <SectionCard key={category.id} title={category.title}>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-ocean/10 flex items-center justify-center shrink-0">
                <category.icon className="w-5 h-5 text-ocean" />
              </div>
              <p className="text-sm text-muted-foreground">{category.description}</p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Push Notifications</span>
                <Switch checked={category.channels.push} onCheckedChange={() => toggleChannel(category.id, "push")} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Text Messages</span>
                <Switch checked={category.channels.text} onCheckedChange={() => toggleChannel(category.id, "text")} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Email</span>
                <Switch checked={category.channels.email} onCheckedChange={() => toggleChannel(category.id, "email")} />
              </div>
            </div>
          </div>
        </SectionCard>
      ))}
    </div>
  )
}

export default function NotificationsPage() {
  return (
    <AppShell>
      <NotificationsContent />
    </AppShell>
  )
}
