"use client"

import { useState, use } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import { getSiteById } from "@/lib/data-helpers"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, QrCode, Keyboard, Camera, Check } from "lucide-react"

function AddCameraContent({ siteId }: { siteId: string }) {
  const router = useRouter()
  const site = getSiteById(siteId)

  const [step, setStep] = useState<"choose" | "scan" | "serial" | "confirm">("choose")
  const [serial, setSerial] = useState("")
  const [cameraName, setCameraName] = useState("")
  const [connectionType, setConnectionType] = useState<"PoE" | "Wi-Fi">("PoE")
  const [saved, setSaved] = useState(false)

  if (!site) {
    return (
      <div className="px-4 py-4">
        <p className="text-muted-foreground">Site not found</p>
      </div>
    )
  }

  const handleSimulateScan = () => {
    setSerial(`CAM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`)
    setStep("confirm")
  }

  const handleContinueSerial = () => {
    if (serial) {
      setStep("confirm")
    }
  }

  const handleAddCamera = () => {
    setSaved(true)
    setTimeout(() => {
      router.push(`/settings/locations/${siteId}`)
    }, 500)
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href={step === "choose" ? `/settings/locations/${siteId}` : "#"}
          onClick={(e) => {
            if (step !== "choose") {
              e.preventDefault()
              setStep("choose")
            }
          }}
          className="p-2 -ml-2 rounded-lg active:bg-muted"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Add Camera</h1>
          <p className="text-sm text-muted-foreground">to {site.site_name}</p>
        </div>
      </div>

      {/* Choose Method */}
      {step === "choose" && (
        <div className="space-y-4">
          <SectionCard title="How would you like to add your camera?">
            <div className="space-y-3">
              <button
                onClick={() => setStep("scan")}
                className="w-full p-4 rounded-xl bg-muted/50 border border-border/30 active:bg-muted text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean/10 flex items-center justify-center">
                    <QrCode className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Scan QR Code</p>
                    <p className="text-sm text-muted-foreground">Scan the code on your camera label</p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setStep("serial")}
                className="w-full p-4 rounded-xl bg-muted/50 border border-border/30 active:bg-muted text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-ocean/10 flex items-center justify-center">
                    <Keyboard className="w-6 h-6 text-ocean" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Enter Serial Number</p>
                    <p className="text-sm text-muted-foreground">Type the serial manually</p>
                  </div>
                </div>
              </button>
            </div>
          </SectionCard>
        </div>
      )}

      {/* Scan QR */}
      {step === "scan" && (
        <div className="space-y-4">
          <SectionCard title="Scan QR Code">
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-border">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Camera viewfinder placeholder</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Point your camera at the QR code on the Eddie camera label.
              </p>
              <Button
                onClick={handleSimulateScan}
                className="w-full h-12 bg-ocean hover:bg-ocean/90 text-white font-medium rounded-xl"
              >
                Simulate Scan
              </Button>
            </div>
          </SectionCard>
        </div>
      )}

      {/* Enter Serial */}
      {step === "serial" && (
        <div className="space-y-4">
          <SectionCard title="Enter Serial Number">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="serial">Serial Number</Label>
                <Input
                  id="serial"
                  placeholder="e.g., CAM-ABC123"
                  value={serial}
                  onChange={(e) => setSerial(e.target.value)}
                  className="h-12 font-mono"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                Find the serial number on the back of your Eddie camera or on the box.
              </p>
              <Button
                onClick={handleContinueSerial}
                disabled={!serial}
                className="w-full h-12 bg-ocean hover:bg-ocean/90 text-white font-medium rounded-xl"
              >
                Continue
              </Button>
            </div>
          </SectionCard>
        </div>
      )}

      {/* Confirm */}
      {step === "confirm" && (
        <div className="space-y-4">
          <SectionCard title="Confirm Camera Details">
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-muted/50 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1">Serial Number</p>
                <p className="font-mono font-medium text-foreground">{serial}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cameraName">Camera Name</Label>
                <Input
                  id="cameraName"
                  placeholder="e.g., Pool Deck East"
                  value={cameraName}
                  onChange={(e) => setCameraName(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label>Connection Type</Label>
                <Select value={connectionType} onValueChange={(v) => setConnectionType(v as "PoE" | "Wi-Fi")}>
                  <SelectTrigger className="h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PoE">PoE (Power over Ethernet)</SelectItem>
                    <SelectItem value="Wi-Fi">Wi-Fi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleAddCamera}
                disabled={!cameraName || saved}
                className="w-full h-12 bg-ocean hover:bg-ocean/90 text-white font-medium rounded-xl"
              >
                {saved ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Added
                  </>
                ) : (
                  "Add Camera"
                )}
              </Button>
            </div>
          </SectionCard>
        </div>
      )}
    </div>
  )
}

export default function AddCameraPage({ params }: { params: Promise<{ siteId: string }> }) {
  const { siteId } = use(params)
  return (
    <AppShell>
      <AddCameraContent siteId={siteId} />
    </AppShell>
  )
}
