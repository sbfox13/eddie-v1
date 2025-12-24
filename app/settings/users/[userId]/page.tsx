"use client"

import { useState, use } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { SectionCard } from "@/components/design-system/section-card"
import { getUserById } from "@/lib/data-helpers"
import type { UserRole, UserStatus } from "@/lib/types"
import { useRouter } from "next/navigation"
import { Save, Trash2 } from "lucide-react"

// UI only placeholder - User Details editing
// Backend integration: Will connect to users API for update/delete operations

const roles: UserRole[] = ["Primary Admin", "Admin", "Standard", "View-only", "Temporary"]
const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

function UserDetailsContent({ userId }: { userId: string }) {
  const router = useRouter()
  const user = getUserById(userId)

  const [firstName, setFirstName] = useState(user?.first_name || "")
  const [lastName, setLastName] = useState(user?.last_name || "")
  const [email, setEmail] = useState(user?.user_email || "")
  const [phone, setPhone] = useState(user?.user_phone || "")
  const [role, setRole] = useState<UserRole>(user?.user_role || "Standard")
  const [status, setStatus] = useState<UserStatus>(user?.status || "Active")
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [saved, setSaved] = useState(false)

  // Schedule state
  const [accessDays, setAccessDays] = useState<string[]>(user?.schedule?.access_days || [])
  const [startTime, setStartTime] = useState(user?.schedule?.access_hours.start || "09:00")
  const [endTime, setEndTime] = useState(user?.schedule?.access_hours.end || "17:00")

  if (!user) {
    return (
      <div className="px-4 py-4">
        <Breadcrumb label="Users" backHref="/settings/users" />
        <p className="text-muted-foreground mt-4">User not found</p>
      </div>
    )
  }

  const toggleDay = (day: string) => {
    setAccessDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = () => {
    setShowDeleteModal(false)
    router.push("/settings/users")
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Users" backHref="/settings/users" />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">User Details</h1>
          <p className="text-sm text-muted-foreground">
            {user.first_name} {user.last_name}
          </p>
        </div>

        {/* User Info */}
        <SectionCard title="User Information">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} className="h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-12" />
            </div>

            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between py-2">
              <Label htmlFor="status">Active</Label>
              <Switch
                id="status"
                checked={status === "Active"}
                onCheckedChange={(checked) => setStatus(checked ? "Active" : "Disabled")}
              />
            </div>
          </div>
        </SectionCard>

        {/* Read-only fields */}
        <SectionCard title="System Information">
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/30">
              <span className="text-sm text-muted-foreground">User ID</span>
              <span className="text-sm text-eddie-graphite font-mono">{user.user_id}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Group ID</span>
              <span className="text-sm text-eddie-graphite font-mono">{user.group_id}</span>
            </div>
          </div>
        </SectionCard>

        {/* Temporary User Schedule - Fixed color classes */}
        {role === "Temporary" && (
          <SectionCard title="Access Schedule">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Days of Week</Label>
                <div className="flex flex-wrap gap-2">
                  {daysOfWeek.map((day) => (
                    <button
                      key={day}
                      onClick={() => toggleDay(day)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        accessDays.includes(day) ? "bg-eddie-ocean text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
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
          </SectionCard>
        )}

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
            Delete User
          </Button>
        </div>

        {/* Delete Modal - Improved safety copy */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h2 className="text-lg font-heading text-eddie-graphite">Delete User?</h2>
              <p className="text-sm text-muted-foreground">
                This will permanently remove {user.first_name} {user.last_name} from your group. They will no longer
                receive alerts or have access to any sites. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowDeleteModal(false)} className="flex-1 h-12 rounded-xl">
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  className="flex-1 h-12 rounded-xl bg-eddie-coral hover:bg-eddie-coral/90 text-white"
                >
                  Delete User
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function UserDetailsPage({ params }: { params: Promise<{ userId: string }> }) {
  const { userId } = use(params)
  return (
    <AppShell>
      <UserDetailsContent userId={userId} />
    </AppShell>
  )
}
