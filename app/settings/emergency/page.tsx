"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { SectionCard } from "@/components/design-system/section-card"
import type { UserRole } from "@/lib/types"
import Link from "next/link"
import { ArrowLeft, Phone, AlertTriangle, Heart } from "lucide-react"

const roles: UserRole[] = ["Primary Admin", "Admin", "Standard", "View-only", "Temporary"]
const cprOutputOptions = ["App", "Speaker", "Both", "None"] as const

function EmergencyContent() {
  const [enable911Button, setEnable911Button] = useState(true)
  const [notify911Roles, setNotify911Roles] = useState<UserRole[]>(["Primary Admin", "Admin"])
  const [autoCall911, setAutoCall911] = useState(false)
  const [cprOutput, setCprOutput] = useState<(typeof cprOutputOptions)[number]>("Both")

  const toggleRole = (role: UserRole) => {
    setNotify911Roles((prev) => (prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]))
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">911 Integration and CPR Coaching</h1>
          <p className="text-sm text-muted-foreground">Emergency features and coaching options</p>
        </div>
      </div>

      {/* 911 Button */}
      <SectionCard title="911 Button">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-eddie-coral/10 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-eddie-coral" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <Label htmlFor="enable911" className="font-medium">
                  Enable 911 Button
                </Label>
                <Switch id="enable911" checked={enable911Button} onCheckedChange={setEnable911Button} />
              </div>
              <p className="text-sm text-muted-foreground mt-1">Show the Call 911 button in the app header</p>
            </div>
          </div>

          {enable911Button && (
            <div className="space-y-2 pt-2">
              <Label>Notify these user roles if 911 is called</Label>
              <div className="flex flex-wrap gap-2">
                {roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => toggleRole(role)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      notify911Roles.includes(role) ? "bg-eddie-ocean text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* Auto 911 Calling */}
      <SectionCard title="Auto 911 Calling">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <Label htmlFor="auto911" className="font-medium">
                Enable Auto 911 Calling
              </Label>
              <Switch id="auto911" checked={autoCall911} onCheckedChange={setAutoCall911} />
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Automatically call 911 if CPR is detected by the camera
            </p>
          </div>
        </div>
      </SectionCard>

      {/* CPR Coaching Output */}
      <SectionCard title="CPR Coaching Output">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-eddie-teal/10 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-eddie-teal" />
            </div>
            <p className="text-sm text-muted-foreground">Choose where CPR coaching audio plays during an emergency</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {cprOutputOptions.map((option) => (
              <button
                key={option}
                onClick={() => setCprOutput(option)}
                className={`p-4 rounded-xl text-sm font-medium transition-colors border-2 ${
                  cprOutput === option
                    ? "bg-eddie-ocean text-white border-eddie-ocean"
                    : "bg-background text-foreground border-border"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-xs text-muted-foreground">
              <strong>App:</strong> CPR coaching plays through the Eddie mobile app
            </p>
            <p className="text-xs text-muted-foreground">
              <strong>Speaker:</strong> CPR coaching plays through the camera speaker at the pool
            </p>
            <p className="text-xs text-muted-foreground">
              <strong>Both:</strong> CPR coaching plays on both app and camera speaker
            </p>
            <p className="text-xs text-muted-foreground">
              <strong>None:</strong> CPR coaching is disabled
            </p>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}

export default function EmergencyPage() {
  return (
    <AppShell>
      <EmergencyContent />
    </AppShell>
  )
}
