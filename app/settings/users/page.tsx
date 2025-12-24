"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { useSite } from "@/contexts/site-context"
import { getUsersForGroup } from "@/lib/data-helpers"
import type { User } from "@/lib/types"
import Link from "next/link"
import { Plus, ChevronRight, UserIcon } from "lucide-react"

// UI only placeholder - System Users list
// Backend integration: Will connect to users API for CRUD operations

function UsersContent() {
  const { currentGroupId } = useSite()
  const [users] = useState<User[]>(getUsersForGroup(currentGroupId))

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Settings" backHref="/settings" />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">System Users</h1>
          <p className="text-sm text-muted-foreground">People who can access this group</p>
        </div>

        {/* Add User Button */}
        <Link href="/settings/users/add">
          <Button className="w-full h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl">
            <Plus className="w-5 h-5 mr-2" />
            Add User
          </Button>
        </Link>

        {/* Users List - Fixed color classes to use eddie- prefix */}
        <div className="space-y-3">
          {users.map((user) => (
            <Link
              key={user.user_id}
              href={`/settings/users/${user.user_id}`}
              className="block bg-card rounded-xl p-4 border border-border/50 shadow-sm active:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-eddie-ocean/10 flex items-center justify-center shrink-0">
                  {user.profile_photo_url ? (
                    <img
                      src={user.profile_photo_url || "/placeholder.svg"}
                      alt={`${user.first_name} ${user.last_name}`}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <UserIcon className="w-6 h-6 text-eddie-ocean" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-eddie-graphite truncate">
                    {user.first_name} {user.last_name}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        user.user_role === "Primary Admin"
                          ? "bg-eddie-ocean/20 text-eddie-ocean"
                          : user.user_role === "Admin"
                            ? "bg-eddie-teal/20 text-eddie-teal"
                            : user.user_role === "Temporary"
                              ? "bg-amber-500/20 text-amber-600"
                              : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.user_role}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        user.status === "Active" ? "bg-eddie-teal/20 text-eddie-teal" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                  {user.user_role === "Temporary" && user.schedule && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Access: {user.schedule.access_days.slice(0, 3).join(", ")} {user.schedule.access_hours.start} -{" "}
                      {user.schedule.access_hours.end}
                    </p>
                  )}
                </div>

                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function UsersPage() {
  return (
    <AppShell>
      <UsersContent />
    </AppShell>
  )
}
