"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import {
  MapPin,
  Users,
  Bell,
  Shield,
  Clock,
  Phone,
  User,
  Lock,
  CreditCard,
  Gift,
  Share2,
  ChevronRight,
} from "lucide-react"

// UI only placeholder - Settings navigation hub
// Backend integration: None required for navigation structure

function SettingsContent() {
  const eddieSettings = [
    { label: "Locations", icon: MapPin, href: "/settings/locations" },
    { label: "System Users", icon: Users, href: "/settings/users" },
    { label: "My Notifications", icon: Bell, href: "/settings/notifications" },
    { label: "Mode Settings", icon: Shield, href: "/settings/modes" },
    { label: "Arming Automation", icon: Clock, href: "/settings/automation" },
    { label: "911 Integration and CPR Coaching", icon: Phone, href: "/settings/emergency" },
  ]

  const accountSettings = [
    { label: "Account Settings", icon: User, href: "/settings/account" },
    { label: "Data and Privacy", icon: Lock, href: "/settings/privacy" },
    { label: "Plan and Billing", icon: CreditCard, href: "/settings/billing" },
    { label: "Promotions", icon: Gift, href: "/settings/promotions" },
    { label: "Social Media", icon: Share2, href: "/settings/social" },
  ]

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-heading text-eddie-graphite">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage locations, users, notifications, modes, automation, emergency features, and account preferences.
        </p>
      </div>

      {/* Eddie Settings Section */}
      <SectionCard title="Eddie Settings">
        <div className="space-y-2">
          {eddieSettings.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="h-14 rounded-xl bg-muted/50 flex items-center justify-between px-4 border border-border/30 active:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-eddie-ocean" />
                <span className="text-sm font-medium text-eddie-graphite">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </SectionCard>

      {/* Account and App Preferences Section */}
      <SectionCard title="Account and App Preferences">
        <div className="space-y-2">
          {accountSettings.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="h-14 rounded-xl bg-muted/50 flex items-center justify-between px-4 border border-border/30 active:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-eddie-ocean" />
                <span className="text-sm font-medium text-eddie-graphite">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <AppShell>
      <SettingsContent />
    </AppShell>
  )
}
