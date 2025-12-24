"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import type { UserRole } from "@/lib/types"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

const roles: UserRole[] = ["Primary Admin", "Admin", "Standard", "View-only", "Temporary"]
const subjectTypes = ["Adult", "Child", "Person", "Pet"]

function StandbyModeContent() {
  const [delays, setDelays] = useState<Record<string, number>>({
    Adult: 30,
    Child: 10,
    Person: 20,
    Pet: 60,
  })
  const [initialRecipients, setInitialRecipients] = useState<UserRole[]>(["Primary Admin", "Admin"])
  const [escalationTime, setEscalationTime] = useState("60")
  const [escalationRecipients, setEscalationRecipients] = useState<UserRole[]>(["Primary Admin", "Admin", "Standard"])
  const [speakerEnabled, setSpeakerEnabled] = useState(true)

  const toggleRole = (role: UserRole, list: UserRole[], setList: (roles: UserRole[]) => void) => {
    setList(list.includes(role) ? list.filter((r) => r !== role) : [...list, role])
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings/modes" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Standby Mode</h1>
          <p className="text-sm text-muted-foreground">Prevention alert settings</p>
        </div>
      </div>

      {/* Prevention Alert Delays */}
      <SectionCard title="Prevention Alert Delay">
        <p className="text-sm text-muted-foreground mb-4">
          Set how long to wait before triggering an alert for each subject type.
        </p>
        <div className="space-y-6">
          {subjectTypes.map((subject) => (
            <div key={subject} className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>{subject}</Label>
                <span className="text-sm font-medium text-eddie-ocean">
                  {delays[subject] === 0 ? "Immediate" : `${delays[subject]}s`}
                </span>
              </div>
              <Slider
                value={[delays[subject]]}
                onValueChange={([value]) => setDelays((prev) => ({ ...prev, [subject]: value }))}
                min={0}
                max={120}
                step={5}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Initial Recipients */}
      <SectionCard title="Initial Alert Recipients">
        <p className="text-sm text-muted-foreground mb-4">Who receives the first alert notification?</p>
        <div className="flex flex-wrap gap-2">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => toggleRole(role, initialRecipients, setInitialRecipients)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                initialRecipients.includes(role) ? "bg-eddie-ocean text-white" : "bg-muted text-muted-foreground"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </SectionCard>

      {/* Escalation */}
      <SectionCard title="Escalation">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Escalate after</Label>
            <Select value={escalationTime} onValueChange={setEscalationTime}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="120">2 minutes</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Escalation Recipients</Label>
            <div className="flex flex-wrap gap-2">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => toggleRole(role, escalationRecipients, setEscalationRecipients)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    escalationRecipients.includes(role) ? "bg-eddie-ocean text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Camera Speaker Warning */}
      <SectionCard title="Camera Speaker Warning">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="speaker">Play warning on camera speaker</Label>
            <Switch id="speaker" checked={speakerEnabled} onCheckedChange={setSpeakerEnabled} />
          </div>
          <p className="text-sm text-muted-foreground">
            A preset warning message will be played through the camera speaker when an alert is triggered.
          </p>
        </div>
      </SectionCard>
    </div>
  )
}

export default function StandbyModePage() {
  return (
    <AppShell>
      <StandbyModeContent />
    </AppShell>
  )
}
