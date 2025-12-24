"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { Button } from "@/components/ui/button"
import { useSite } from "@/contexts/site-context"
import { getCamerasForSite, getCurrentGroup } from "@/lib/data-helpers"
import { placeholderSites } from "@/lib/placeholder-data"
import type { Site } from "@/lib/types"
import Link from "next/link"
import { Plus, MapPin, Camera, ChevronRight, Info } from "lucide-react"

// UI only placeholder - Locations list
// Backend integration: Will connect to sites API for CRUD operations

function LocationsContent() {
  const { currentGroupId } = useSite()
  const group = getCurrentGroup()
  const [sites] = useState<Site[]>(placeholderSites.filter((s) => s.group_id === currentGroupId))

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Settings" backHref="/settings" />

      <div className="px-4 py-4 space-y-4">
        {/* Header */}
        <div>
          <h1 className="text-xl font-heading text-eddie-graphite">Locations</h1>
          <p className="text-sm text-muted-foreground">Sites and cameras for {group.group_name}</p>
        </div>

        {/* Add Location Button - Fixed color class */}
        <Link href="/settings/locations/add">
          <Button className="w-full h-12 bg-eddie-ocean hover:bg-eddie-ocean/90 text-white font-medium rounded-xl">
            <Plus className="w-5 h-5 mr-2" />
            Add Location
          </Button>
        </Link>

        {/* Sites List - Fixed color classes to use eddie- prefix */}
        <div className="space-y-3">
          {sites.map((site) => {
            const cameras = getCamerasForSite(site.site_id)
            return (
              <Link
                key={site.site_id}
                href={`/settings/locations/${site.site_id}`}
                className="block bg-card rounded-xl p-4 border border-border/50 shadow-sm active:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-eddie-ocean" />
                      <span className="font-semibold text-eddie-graphite">{site.site_name}</span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          site.status === "Active"
                            ? "bg-eddie-teal/20 text-eddie-teal"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {site.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{site.address}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Camera className="w-3 h-3" />
                      <span>
                        {cameras.length} camera{cameras.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground mt-1" />
                </div>

                {/* Emergency Access Note */}
                <div className="mt-3 flex items-start gap-2 p-2 rounded-lg bg-eddie-ocean/5 border border-eddie-ocean/20">
                  <Info className="w-4 h-4 text-eddie-ocean mt-0.5 shrink-0" />
                  <p className="text-xs text-eddie-ocean">
                    Emergency access notes like gate codes can be added here and shared with responders.
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function LocationsPage() {
  return (
    <AppShell>
      <LocationsContent />
    </AppShell>
  )
}
