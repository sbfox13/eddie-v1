"use client"

import { useState, use } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import { getCameraById, getSiteById, formatDateTime } from "@/lib/data-helpers"
import { placeholderSites } from "@/lib/placeholder-data"
import { useRouter } from "next/navigation"
import { Save, Trash2, Move } from "lucide-react"

// UI only placeholder - Camera Details editing
// Backend integration: Will connect to cameras API for update/delete/move operations

function CameraDetailsContent({ siteId, cameraId }: { siteId: string; cameraId: string }) {
  const router = useRouter()
  const camera = getCameraById(cameraId)
  const site = getSiteById(siteId)

  const [cameraName, setCameraName] = useState(camera?.camera_name || "")
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showMoveModal, setShowMoveModal] = useState(false)
  const [moveSiteId, setMoveSiteId] = useState(siteId)
  const [saved, setSaved] = useState(false)

  if (!camera || !site) {
    return (
      <div className="px-4 py-4">
        <Breadcrumb label="Site" backHref={`/settings/locations/${siteId}`} />
        <p className="text-muted-foreground mt-4">Camera not found</p>
      </div>
    )
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = () => {
    setShowDeleteModal(false)
    router.push(`/settings/locations/${siteId}`)
  }

  const handleMove = () => {
    setShowMoveModal(false)
    router.push(`/settings/locations/${moveSiteId}`)
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label={site.site_name} backHref={`/settings/locations/${siteId}`} />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">Camera Details</h1>
          <p className="text-sm text-muted-foreground">{camera.camera_name}</p>
        </div>

        {/* Camera Info - Fixed color classes */}
        <SectionCard title="Camera Information">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Camera ID</span>
              <span className="text-sm text-eddie-graphite font-mono">{camera.camera_id}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Site</span>
              <span className="text-sm text-eddie-graphite">{site.site_name}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Status</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  camera.online_status === "Online"
                    ? "bg-eddie-teal/20 text-eddie-teal"
                    : "bg-eddie-coral/20 text-eddie-coral"
                }`}
              >
                {camera.online_status}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Last Seen</span>
              <span className="text-sm text-eddie-graphite">{formatDateTime(camera.last_seen_at)}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">AI Model</span>
              <span className="text-sm text-eddie-graphite">{camera.ai_model_version}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">Firmware</span>
              <span className="text-sm text-eddie-graphite">{camera.firmware_version}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Lens Status</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  camera.lens_status === "Clear" ? "bg-eddie-teal/20 text-eddie-teal" : "bg-amber-500/20 text-amber-600"
                }`}
              >
                {camera.lens_status}
              </span>
            </div>
          </div>
        </SectionCard>

        {/* Edit Name */}
        <SectionCard title="Edit Camera">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cameraName">Camera Name</Label>
              <Input
                id="cameraName"
                value={cameraName}
                onChange={(e) => setCameraName(e.target.value)}
                className="h-12"
              />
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
            {saved ? "Saved!" : "Save"}
          </Button>
          <Button variant="outline" onClick={() => setShowMoveModal(true)} className="w-full h-12 rounded-xl">
            <Move className="w-5 h-5 mr-2" />
            Move Camera
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowDeleteModal(true)}
            className="w-full h-12 rounded-xl border-eddie-coral text-eddie-coral hover:bg-eddie-coral/10"
          >
            <Trash2 className="w-5 h-5 mr-2" />
            Delete Camera
          </Button>
        </div>

        {/* Delete Modal - Improved safety copy */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h2 className="text-lg font-heading text-eddie-graphite">Delete Camera?</h2>
              <p className="text-sm text-muted-foreground">
                This will permanently delete "{camera.camera_name}" from your system. All recorded footage and alert
                history for this camera will also be removed. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1 h-12 rounded-xl">
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  className="flex-1 h-12 rounded-xl bg-eddie-coral hover:bg-eddie-coral/90 text-white"
                >
                  Delete Camera
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Move Modal */}
        {showMoveModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h2 className="text-lg font-heading text-eddie-graphite">Move Camera</h2>
              <p className="text-sm text-muted-foreground">Select the destination site for this camera.</p>
              <Select value={moveSiteId} onValueChange={setMoveSiteId}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {placeholderSites.map((s) => (
                    <SelectItem key={s.site_id} value={s.site_id}>
                      {s.site_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowMoveModal(false)} className="flex-1 h-12 rounded-xl">
                  Cancel
                </Button>
                <Button
                  onClick={handleMove}
                  disabled={moveSiteId === siteId}
                  className="flex-1 h-12 rounded-xl bg-eddie-ocean hover:bg-eddie-ocean/90 text-white"
                >
                  Move Camera
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function CameraDetailsPage({
  params,
}: {
  params: Promise<{ siteId: string; cameraId: string }>
}) {
  const { siteId, cameraId } = use(params)
  return (
    <AppShell>
      <CameraDetailsContent siteId={siteId} cameraId={cameraId} />
    </AppShell>
  )
}
