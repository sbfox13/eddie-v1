"use client"

import { useState, use } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import { getSiteById, getCamerasForSite, getUserById, formatDateTime } from "@/lib/data-helpers"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Save, Trash2, Plus, Camera, ChevronRight, Clock, User, Settings } from "lucide-react"

// UI only placeholder - Site Details editing
// Backend integration: Will connect to sites API for update/delete operations

const timezones = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "America/Anchorage",
  "Pacific/Honolulu",
]

function SiteDetailsContent({ siteId }: { siteId: string }) {
  const router = useRouter()
  const site = getSiteById(siteId)
  const cameras = getCamerasForSite(siteId)

  const [siteName, setSiteName] = useState(site?.site_name || "")
  const [address, setAddress] = useState(site?.address || "")
  const [accessNotes, setAccessNotes] = useState(site?.access_notes || "")
  const [timezone, setTimezone] = useState(site?.timezone || "America/Chicago")
  const [status, setStatus] = useState(site?.status || "Active")
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [saved, setSaved] = useState(false)

  if (!site) {
    return (
      <div className="px-4 py-4">
        <Breadcrumb label="Locations" backHref="/settings/locations" />
        <p className="text-muted-foreground mt-4">Site not found</p>
      </div>
    )
  }

  const modeUpdatedBy = getUserById(site.current_mode_updated_by)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = () => {
    setShowDeleteModal(false)
    router.push("/settings/locations")
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Locations" backHref="/settings/locations" />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">Site Details</h1>
          <p className="text-sm text-muted-foreground">{site.site_name}</p>
        </div>

        {/* Site Info Section */}
        <SectionCard title="Site Information">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input id="siteName" value={siteName} onChange={(e) => setSiteName(e.target.value)} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accessNotes">Access Notes</Label>
              <Textarea
                id="accessNotes"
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

            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as "Active" | "Inactive")}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>

        {/* Current Mode Section - Fixed color classes */}
        <SectionCard title="Current Mode">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Mode</span>
              <span
                className={`text-sm font-medium px-3 py-1 rounded-full ${
                  site.current_mode === "Swim"
                    ? "bg-eddie-teal/20 text-eddie-teal"
                    : site.current_mode === "Standby"
                      ? "bg-eddie-ocean/20 text-eddie-ocean"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {site.current_mode}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Updated</span>
              </div>
              <span className="text-sm text-eddie-graphite">{formatDateTime(site.current_mode_updated_at)}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span>Updated By</span>
              </div>
              <span className="text-sm text-eddie-graphite">
                {modeUpdatedBy ? `${modeUpdatedBy.first_name} ${modeUpdatedBy.last_name}` : "System"}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Settings className="w-4 h-4" />
                <span>Source</span>
              </div>
              <span className="text-sm text-eddie-graphite">{site.mode_source}</span>
            </div>
          </div>
        </SectionCard>

        {/* Actions - Fixed color classes */}
        <div className="space-y-3">
          <Button
            onClick={handleSave}
            className="w-full h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl"
          >
            <Save className="w-5 h-5 mr-2" />
            {saved ? "Saved!" : "Save Changes"}
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowDeleteModal(true)}
            className="w-full h-12 rounded-xl border-eddie-coral text-eddie-coral hover:bg-eddie-coral/10"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Delete Location
          </Button>
        </div>

        {/* Cameras Section - Fixed color classes */}
        <SectionCard title="Cameras at this location">
          {cameras.length === 0 ? (
            <div className="text-center py-6">
              <Camera className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-4">No cameras at this location</p>
            </div>
          ) : (
            <div className="space-y-2">
              {cameras.map((camera) => (
                <Link
                  key={camera.camera_id}
                  href={`/settings/locations/${siteId}/cameras/${camera.camera_id}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/30 active:bg-muted"
                >
                  <div className="space-y-1">
                    <span className="font-medium text-sm text-eddie-graphite">{camera.camera_name}</span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          camera.online_status === "Online"
                            ? "bg-eddie-teal/20 text-eddie-teal"
                            : "bg-eddie-coral/20 text-eddie-coral"
                        }`}
                      >
                        {camera.online_status}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          camera.lens_status === "Clear"
                            ? "bg-eddie-teal/20 text-eddie-teal"
                            : "bg-amber-500/20 text-amber-600"
                        }`}
                      >
                        Lens {camera.lens_status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Last seen: {formatDateTime(camera.last_seen_at)}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              ))}
            </div>
          )}

          <Link href={`/settings/locations/${siteId}/cameras/add`} className="block mt-4">
            <Button className="w-full h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl">
              <Plus className="w-5 h-5 mr-2" />
              Add Camera
            </Button>
          </Link>
        </SectionCard>

        {/* Delete Modal - Improved safety copy */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h2 className="text-lg font-heading text-eddie-graphite">Delete Location?</h2>
              <p className="text-sm text-muted-foreground">
                This will permanently delete "{site.site_name}" and all {cameras.length} camera(s) associated with it.
                All recorded footage and alert history for this location will also be removed. This action cannot be
                undone.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1 h-12 rounded-xl">
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  className="flex-1 h-12 rounded-xl bg-eddie-coral hover:bg-eddie-coral/90 text-white"
                >
                  Delete Location
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function SiteDetailsPage({ params }: { params: Promise<{ siteId: string }> }) {
  const { siteId } = use(params)
  return (
    <AppShell>
      <SiteDetailsContent siteId={siteId} />
    </AppShell>
  )
}
