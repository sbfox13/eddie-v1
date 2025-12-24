"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Check } from "lucide-react"

const timezones = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "America/Anchorage",
  "Pacific/Honolulu",
]

function AddLocationContent() {
  const router = useRouter()
  const [siteName, setSiteName] = useState("")
  const [address, setAddress] = useState("")
  const [accessNotes, setAccessNotes] = useState("")
  const [timezone, setTimezone] = useState("America/Chicago")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => {
      router.push("/settings/locations")
    }, 500)
  }

  return (
    <div className="px-4 py-4 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings/locations" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Add Location</h1>
          <p className="text-sm text-muted-foreground">Create a new site for your group</p>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="siteName">Site Name</Label>
          <Input
            id="siteName"
            placeholder="e.g., Main House Pool"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="h-12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Textarea
            id="address"
            placeholder="Enter full street address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="accessNotes">Access Notes</Label>
          <Textarea
            id="accessNotes"
            placeholder="Gate codes, entry instructions, etc."
            value={accessNotes}
            onChange={(e) => setAccessNotes(e.target.value)}
            className="min-h-[80px]"
          />
        </div>

        <div className="space-y-2">
          <Label>Timezone</Label>
          <Select value={timezone} onValueChange={setTimezone}>
            <SelectTrigger className="h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {timezones.map((tz) => (
                <SelectItem key={tz} value={tz}>
                  {tz.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3 pt-4">
        <Button
          onClick={handleSave}
          disabled={!siteName || !address || saved}
          className="w-full h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl"
        >
          {saved ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              Saved
            </>
          ) : (
            "Save Location"
          )}
        </Button>
        <Link href="/settings/locations">
          <Button variant="outline" className="w-full h-12 rounded-xl bg-transparent">
            Cancel
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default function AddLocationPage() {
  return (
    <AppShell>
      <AddLocationContent />
    </AppShell>
  )
}
