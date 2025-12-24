"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2, X } from "lucide-react"

type Schedule = {
  id: string
  label: string
  days: string[]
  startTime: string
  endTime: string
}

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

function OffModeContent() {
  const [schedules, setSchedules] = useState<Schedule[]>([
    {
      id: "1",
      label: "Weekly Pool Cleaning",
      days: ["Wednesday"],
      startTime: "10:00",
      endTime: "12:00",
    },
  ])
  const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null)
  const [showModal, setShowModal] = useState(false)

  const [label, setLabel] = useState("")
  const [days, setDays] = useState<string[]>([])
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("17:00")

  const toggleDay = (day: string) => {
    setDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))
  }

  const openAddModal = () => {
    setEditingSchedule(null)
    setLabel("")
    setDays([])
    setStartTime("09:00")
    setEndTime("17:00")
    setShowModal(true)
  }

  const openEditModal = (schedule: Schedule) => {
    setEditingSchedule(schedule)
    setLabel(schedule.label)
    setDays(schedule.days)
    setStartTime(schedule.startTime)
    setEndTime(schedule.endTime)
    setShowModal(true)
  }

  const handleSave = () => {
    if (editingSchedule) {
      setSchedules((prev) =>
        prev.map((s) => (s.id === editingSchedule.id ? { ...s, label, days, startTime, endTime } : s)),
      )
    } else {
      setSchedules((prev) => [...prev, { id: Date.now().toString(), label, days, startTime, endTime }])
    }
    setShowModal(false)
  }

  const handleDelete = (id: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div className="px-4 py-4 space-y-4 pb-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings/modes" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Off Mode</h1>
          <p className="text-sm text-muted-foreground">Schedule planned downtime like pool cleaning</p>
        </div>
      </div>

      {/* Schedules */}
      <SectionCard title="Scheduled Downtime">
        {schedules.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-muted-foreground mb-4">No scheduled downtime</p>
          </div>
        ) : (
          <div className="space-y-3">
            {schedules.map((schedule) => (
              <div key={schedule.id} className="p-4 rounded-xl bg-muted/50 border border-border/30">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-foreground">{schedule.label}</p>
                    <p className="text-sm text-muted-foreground mt-1">{schedule.days.join(", ")}</p>
                    <p className="text-sm text-muted-foreground">
                      {schedule.startTime} - {schedule.endTime}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openEditModal(schedule)} className="p-2 rounded-lg hover:bg-muted">
                      <Pencil className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button onClick={() => handleDelete(schedule.id)} className="p-2 rounded-lg hover:bg-muted">
                      <Trash2 className="w-4 h-4 text-eddie-coral" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </SectionCard>

      {/* Button */}
      <Button
        onClick={openAddModal}
        className="w-full h-14 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-semibold rounded-xl shadow-sm"
      >
        <Plus className="w-5 h-5 mr-2" />
        Add New Schedule
      </Button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
          <div className="bg-card rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md max-h-[90vh] flex flex-col shadow-xl">
            {/* Fixed Header */}
            <div className="flex items-center justify-between p-6 border-b border-border shrink-0">
              <h2 className="text-lg font-bold text-foreground">
                {editingSchedule ? "Edit Schedule" : "Add Schedule"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 -mr-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="space-y-2">
                <Label htmlFor="label" className="text-sm font-medium">
                  Label
                </Label>
                <Input
                  id="label"
                  placeholder="e.g., Pool Cleaning"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Days of Week</Label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        days.includes(day)
                          ? "bg-eddie-ocean text-white shadow-sm"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Select one or more days for this schedule</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime" className="text-sm font-medium">
                    Start Time
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime" className="text-sm font-medium">
                    End Time
                  </Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="h-12"
                  />
                </div>
              </div>
            </div>

            {/* Fixed Footer with Actions */}
            <div className="p-6 border-t border-border bg-card shrink-0 pb-8">
              <div className="flex gap-3">
                <Button
                  onClick={() => setShowModal(false)}
                  variant="outline"
                  className="flex-1 h-12 font-medium rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!label || days.length === 0}
                  className="flex-1 h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl disabled:opacity-50"
                >
                  {editingSchedule ? "Save Changes" : "Save"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function OffModePage() {
  return (
    <AppShell>
      <OffModeContent />
    </AppShell>
  )
}
