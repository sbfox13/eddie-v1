"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { useSite } from "@/contexts/site-context"
import { getCamerasForSite, formatDateTime, getSitesForGroup } from "@/lib/data-helpers"
import type { Camera } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ChevronLeft,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  CameraIcon,
  Eye,
  Cpu,
  Clock,
  Wifi,
  Pencil,
  ArrowRightLeft,
  Trash2,
  Plus,
} from "lucide-react"

export default function SystemStatusPage() {
  return (
    <AppShell>
      <SystemStatusContent />
    </AppShell>
  )
}

function SystemStatusContent() {
  const router = useRouter()
  const { currentSite, currentGroupId } = useSite()
  const sites = getSitesForGroup(currentGroupId)

  // Local state for cameras (to allow editing/deleting)
  const [cameras, setCameras] = useState<Camera[]>(() => getCamerasForSite(currentSite.site_id))

  // Update cameras when site changes
  const siteCameras = useMemo(() => {
    return getCamerasForSite(currentSite.site_id)
  }, [currentSite.site_id])

  // Sync local state when site changes
  useState(() => {
    setCameras(siteCameras)
  })

  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [moveModalOpen, setMoveModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null)
  const [editName, setEditName] = useState("")
  const [moveSiteId, setMoveSiteId] = useState("")

  // Calculate overall status
  const overallStatus = useMemo(() => {
    if (siteCameras.some((c) => c.lens_status === "Covered")) return "Error"
    if (siteCameras.some((c) => c.online_status === "Offline")) return "Offline"
    return "Online"
  }, [siteCameras])

  // Calculate metrics
  const camerasOnline = siteCameras.filter((c) => c.online_status === "Online").length
  const lensesClear = siteCameras.filter((c) => c.lens_status === "Clear").length
  const aiVersions = siteCameras.map((c) => c.ai_model_version)
  const uniqueAiVersions = [...new Set(aiVersions)]
  const aiModelSummary = uniqueAiVersions.length === 1 ? `v${uniqueAiVersions[0]}` : "Mixed"
  const lastSeenAt =
    siteCameras.length > 0
      ? siteCameras.reduce((latest, cam) => {
          const camDate = new Date(cam.last_seen_at)
          return camDate > latest ? camDate : latest
        }, new Date(0))
      : null

  // Handlers
  const handleEditName = (camera: Camera) => {
    setSelectedCamera(camera)
    setEditName(camera.camera_name)
    setEditModalOpen(true)
  }

  const handleMoveSite = (camera: Camera) => {
    setSelectedCamera(camera)
    setMoveSiteId(camera.site_id)
    setMoveModalOpen(true)
  }

  const handleDelete = (camera: Camera) => {
    setSelectedCamera(camera)
    setDeleteModalOpen(true)
  }

  const saveEditName = () => {
    if (selectedCamera) {
      setCameras((prev) =>
        prev.map((c) => (c.camera_id === selectedCamera.camera_id ? { ...c, camera_name: editName } : c)),
      )
    }
    setEditModalOpen(false)
    setSelectedCamera(null)
  }

  const saveMoveSite = () => {
    if (selectedCamera && moveSiteId !== selectedCamera.site_id) {
      setCameras((prev) => prev.filter((c) => c.camera_id !== selectedCamera.camera_id))
    }
    setMoveModalOpen(false)
    setSelectedCamera(null)
  }

  const confirmDelete = () => {
    if (selectedCamera) {
      setCameras((prev) => prev.filter((c) => c.camera_id !== selectedCamera.camera_id))
    }
    setDeleteModalOpen(false)
    setSelectedCamera(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Online":
        return "bg-eddie-teal text-white"
      case "Offline":
        return "bg-muted text-muted-foreground"
      case "Error":
        return "bg-eddie-coral text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Online":
        return <CheckCircle2 className="w-4 h-4" />
      case "Offline":
        return <XCircle className="w-4 h-4" />
      case "Error":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Back button row */}
      <div className="px-4 py-3 border-b border-border/50">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-eddie-ocean font-medium min-h-[44px]"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Overview</span>
        </button>
      </div>

      {/* Page header */}
      <div className="px-4 py-4">
        <h1 className="font-heading text-2xl text-eddie-graphite">System Status</h1>
        <p className="text-sm text-muted-foreground mt-1">{currentSite.site_name}</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-6 space-y-4">
        {/* Site summary card */}
        <div className="bg-card rounded-xl shadow-sm border border-border/50 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg text-eddie-graphite">Site Overview</h2>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${getStatusColor(overallStatus)}`}
            >
              {getStatusIcon(overallStatus)}
              {overallStatus}
            </span>
          </div>

          {siteCameras.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <CameraIcon className="w-4 h-4" />
                  <span className="text-xs">Cameras Online</span>
                </div>
                <p className="font-heading text-xl text-eddie-graphite">
                  {camerasOnline}/{siteCameras.length}
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Eye className="w-4 h-4" />
                  <span className="text-xs">Lenses Clear</span>
                </div>
                <p className="font-heading text-xl text-eddie-graphite">
                  {lensesClear}/{siteCameras.length}
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Cpu className="w-4 h-4" />
                  <span className="text-xs">AI Model</span>
                </div>
                <p className="font-heading text-xl text-eddie-graphite">{aiModelSummary}</p>
              </div>

              <div className="bg-muted/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs">Last Seen</span>
                </div>
                <p className="font-heading text-sm text-eddie-graphite">
                  {lastSeenAt ? formatDateTime(lastSeenAt.toISOString()) : "N/A"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No cameras at this site</p>
          )}
        </div>

        {/* Camera list or empty state */}
        {cameras.length === 0 ? (
          <div className="bg-card rounded-xl shadow-sm border border-border/50 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-eddie-ocean/10 flex items-center justify-center mx-auto mb-4">
              <CameraIcon className="w-8 h-8 text-eddie-ocean" />
            </div>
            <h3 className="font-heading text-lg text-eddie-graphite mb-2">No Cameras</h3>
            <p className="text-sm text-muted-foreground mb-4">This site doesn't have any cameras yet.</p>
            <Button
              onClick={() => router.push("/add-camera")}
              className="bg-eddie-ocean hover:bg-eddie-ocean/90 text-white min-h-[44px]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Camera
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="font-heading text-lg text-eddie-graphite">Cameras ({cameras.length})</h2>

            {cameras.map((camera) => (
              <div key={camera.camera_id} className="bg-card rounded-xl shadow-sm border border-border/50 p-4">
                {/* Row 1: Name and online status */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-heading text-base text-eddie-graphite">{camera.camera_name}</h3>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      camera.online_status === "Online" ? "bg-eddie-teal text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {camera.online_status === "Online" ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <XCircle className="w-3 h-3" />
                    )}
                    {camera.online_status}
                  </span>
                </div>

                {/* Row 2: Lens, Connection, Uptime */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
                      camera.lens_status === "Clear"
                        ? "bg-eddie-teal/10 text-eddie-teal"
                        : "bg-eddie-coral/10 text-eddie-coral"
                    }`}
                  >
                    <Eye className="w-3 h-3" />
                    {camera.lens_status}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                    <Wifi className="w-3 h-3" />
                    {camera.connection_type}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {camera.uptime}
                  </span>
                </div>

                {/* Row 3: AI Status, AI Model, Firmware */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${
                      camera.ai_status === "Running"
                        ? "bg-eddie-teal/10 text-eddie-teal"
                        : camera.ai_status === "Updating"
                          ? "bg-eddie-ocean/10 text-eddie-ocean"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Cpu className="w-3 h-3" />
                    {camera.ai_status}
                  </span>
                  <span className="text-xs text-muted-foreground">AI Model v{camera.ai_model_version}</span>
                  <span className="text-xs text-muted-foreground">Firmware v{camera.firmware_version}</span>
                </div>

                {/* Row 4: Last seen */}
                <div className="text-xs text-muted-foreground mb-4">
                  <p>Last seen: {formatDateTime(camera.last_seen_at)}</p>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditName(camera)}
                    className="flex-1 min-h-[44px]"
                  >
                    <Pencil className="w-4 h-4 mr-1.5" />
                    Edit Name
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleMoveSite(camera)}
                    className="flex-1 min-h-[44px]"
                  >
                    <ArrowRightLeft className="w-4 h-4 mr-1.5" />
                    Move Site
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(camera)}
                    className="flex-1 min-h-[44px] text-eddie-coral hover:text-eddie-coral hover:border-eddie-coral"
                  >
                    <Trash2 className="w-4 h-4 mr-1.5" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Name Modal */}
      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading">Edit Camera Name</DialogTitle>
            <DialogDescription>Enter a new name for this camera.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="camera-name" className="text-sm font-medium">
              Camera Name
            </Label>
            <Input
              id="camera-name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="mt-2 min-h-[44px]"
              placeholder="Enter camera name"
            />
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setEditModalOpen(false)} className="min-h-[44px]">
              Cancel
            </Button>
            <Button onClick={saveEditName} className="bg-eddie-ocean hover:bg-eddie-ocean/90 text-white min-h-[44px]">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Move Site Modal */}
      <Dialog open={moveModalOpen} onOpenChange={setMoveModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading">Move Camera to Another Site</DialogTitle>
            <DialogDescription>Select the site where you want to move this camera.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="move-site" className="text-sm font-medium">
              Destination Site
            </Label>
            <Select value={moveSiteId} onValueChange={setMoveSiteId}>
              <SelectTrigger className="mt-2 min-h-[44px]">
                <SelectValue placeholder="Select a site" />
              </SelectTrigger>
              <SelectContent>
                {sites.map((site) => (
                  <SelectItem key={site.site_id} value={site.site_id}>
                    {site.site_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setMoveModalOpen(false)} className="min-h-[44px]">
              Cancel
            </Button>
            <Button
              onClick={saveMoveSite}
              disabled={moveSiteId === selectedCamera?.site_id}
              className="bg-eddie-ocean hover:bg-eddie-ocean/90 text-white min-h-[44px]"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-heading text-eddie-coral">Delete Camera</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedCamera?.camera_name}"? This action cannot be undone and will
              permanently remove this camera from your system.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)} className="min-h-[44px]">
              Cancel
            </Button>
            <Button onClick={confirmDelete} className="bg-eddie-coral hover:bg-eddie-coral/90 text-white min-h-[44px]">
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
