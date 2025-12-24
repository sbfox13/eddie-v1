"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { SectionCard } from "@/components/design-system/section-card"
import { Download, Trash2, X } from "lucide-react"

// UI only placeholder - Data and Privacy settings
// Backend integration: Will connect to user preferences API and data export/deletion endpoints

function PrivacyContent() {
  const [allowDataUse, setAllowDataUse] = useState(true)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deletePassword, setDeletePassword] = useState("")
  const [dataRequested, setDataRequested] = useState(false)
  const [deletionRequested, setDeletionRequested] = useState(false)

  const handleRequestData = () => {
    setDataRequested(true)
    setTimeout(() => setDataRequested(false), 3000)
  }

  const handleRequestDeletion = () => {
    setDeletionRequested(true)
    setTimeout(() => setDeletionRequested(false), 3000)
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Settings" backHref="/settings" />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">Data and Privacy</h1>
          <p className="text-sm text-muted-foreground">Manage your data preferences</p>
        </div>

        {/* Privacy Policy */}
        <SectionCard title="Privacy Policy">
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>
              Eddie is committed to protecting your privacy and ensuring the security of your personal information. We
              collect and process data only as necessary to provide our pool safety monitoring service.
            </p>
            <p>
              Your video footage and alert data are encrypted and stored securely. We retain footage for 30 days unless
              you choose to save specific clips. Alert data is retained for your reference but can be deleted upon
              request.
            </p>
            <p>
              We do not sell your personal information to third parties. Data may be shared with emergency services only
              when you initiate a 911 call through the app.
            </p>
          </div>
        </SectionCard>

        {/* AI Training */}
        <SectionCard title="AI Training">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <Label htmlFor="aiTraining" className="font-medium">
                  Allow use of my data to improve AI training
                </Label>
                <Switch id="aiTraining" checked={allowDataUse} onCheckedChange={setAllowDataUse} />
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Help improve Eddie&apos;s detection accuracy by allowing anonymized video clips to be used for AI model
                training.
              </p>
            </div>
          </div>
        </SectionCard>

        {/* Data Requests */}
        <SectionCard title="Your Data">
          <div className="space-y-3">
            <Button
              variant="outline"
              onClick={handleRequestData}
              disabled={dataRequested}
              className="w-full h-12 rounded-xl bg-transparent"
            >
              <Download className="w-5 h-5 mr-2" />
              {dataRequested ? "Request Sent" : "Request a copy of my data"}
            </Button>
            <Button
              variant="outline"
              onClick={handleRequestDeletion}
              disabled={deletionRequested}
              className="w-full h-12 rounded-xl bg-transparent"
            >
              <Trash2 className="w-5 h-5 mr-2" />
              {deletionRequested ? "Request Sent" : "Request deletion of all data"}
            </Button>
          </div>
        </SectionCard>

        {/* Account Deletion - Fixed color classes to use eddie- prefix */}
        <SectionCard title="Delete Account">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Permanently delete your Eddie account and all associated data. This action cannot be undone.
            </p>
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(true)}
              className="w-full h-12 rounded-xl border-eddie-coral text-eddie-coral hover:bg-eddie-coral/10"
            >
              <Trash2 className="w-5 h-5 mr-2" />
              Delete Account
            </Button>
          </div>
        </SectionCard>

        {/* Delete Modal - Fixed color classes and improved safety copy */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-heading text-eddie-graphite">Delete Account</h2>
                <button onClick={() => setShowDeleteModal(false)} className="p-2 rounded-lg hover:bg-muted">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-muted-foreground">
                This will permanently delete your account, all sites, cameras, and recorded data. This action cannot be
                undone. Please ensure you have exported any data you wish to keep.
              </p>

              <div className="space-y-2">
                <Label htmlFor="deletePassword">Enter your password to confirm</Label>
                <Input
                  id="deletePassword"
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  className="h-12"
                  placeholder="Password"
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1 h-12 rounded-xl">
                  Cancel
                </Button>
                <Button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={!deletePassword}
                  className="flex-1 h-12 rounded-xl bg-eddie-coral hover:bg-eddie-coral/90 text-white"
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function PrivacyPage() {
  return (
    <AppShell>
      <PrivacyContent />
    </AppShell>
  )
}
