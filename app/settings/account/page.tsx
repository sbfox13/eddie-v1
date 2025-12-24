"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SectionCard } from "@/components/design-system/section-card"
import { placeholderUsers } from "@/lib/placeholder-data"
import Link from "next/link"
import { ArrowLeft, Save, LogOut, Camera, User } from "lucide-react"

const relationships = ["Head of Household", "Neighbor", "Babysitter", "Staff"]

function AccountContent() {
  // Simulate current user as first user
  const currentUser = placeholderUsers[0]

  const [firstName, setFirstName] = useState(currentUser.first_name)
  const [lastName, setLastName] = useState(currentUser.last_name)
  const [email, setEmail] = useState(currentUser.user_email)
  const [phone, setPhone] = useState(currentUser.user_phone)
  const [relationship, setRelationship] = useState("Head of Household")
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleLogout = () => {
    // UI only - would handle logout
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Account Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your profile</p>
        </div>
      </div>

      {/* Profile Photo */}
      <SectionCard title="Profile Photo">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-ocean/10 flex items-center justify-center">
            {currentUser.profile_photo_url ? (
              <img
                src={currentUser.profile_photo_url || "/placeholder.svg"}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover"
              />
            ) : (
              <User className="w-10 h-10 text-ocean" />
            )}
          </div>
          <Button variant="outline" className="h-12 rounded-xl bg-transparent">
            <Camera className="w-5 h-5 mr-2" />
            Change Photo
          </Button>
        </div>
      </SectionCard>

      {/* Personal Info */}
      <SectionCard title="Personal Information">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="h-12" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-12" />
          </div>

          <div className="space-y-2">
            <Label>Relationship to Group</Label>
            <Select value={relationship} onValueChange={setRelationship}>
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {relationships.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </SectionCard>

      {/* Password */}
      <SectionCard title="Change Password">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              id="currentPassword"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-12"
            />
          </div>
        </div>
      </SectionCard>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          onClick={handleSave}
          className="w-full h-12 bg-ocean hover:bg-ocean/90 text-white font-medium rounded-xl"
        >
          <Save className="w-5 h-5 mr-2" />
          {saved ? "Saved!" : "Save Changes"}
        </Button>
        <Button
          variant="outline"
          onClick={handleLogout}
          className="w-full h-12 rounded-xl border-coral text-coral hover:bg-coral/10 bg-transparent"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>
    </div>
  )
}

export default function AccountPage() {
  return (
    <AppShell>
      <AccountContent />
    </AppShell>
  )
}
