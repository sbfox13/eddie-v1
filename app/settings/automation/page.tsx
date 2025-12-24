"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

function AutomationContent() {
  const [autoArmingTimeout, setAutoArmingTimeout] = useState("off")

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Arming Automation</h1>
          <p className="text-sm text-muted-foreground">Automatic mode behavior</p>
        </div>
      </div>

      <SectionCard title="Auto Arming">
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Automatically switch to Standby mode when no motion is detected in Swim Mode.
          </p>
          <div className="space-y-2">
            <Label>No motion timeout</Label>
            <Select value={autoArmingTimeout} onValueChange={setAutoArmingTimeout}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="off">Off</SelectItem>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}

export default function AutomationPage() {
  return (
    <AppShell>
      <AutomationContent />
    </AppShell>
  )
}
