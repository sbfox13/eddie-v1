"use client"

import { useState } from "react"
import { Phone, ChevronDown, Check } from "lucide-react"
import { EddieLogo } from "./eddie-logo"
import { useSite } from "@/contexts/site-context"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function GlobalHeader() {
  const { sites, currentSite, setCurrentSite } = useSite()
  const [show911Modal, setShow911Modal] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-border safe-area-top">
        <div className="flex items-center justify-between px-3 py-2 min-h-[56px]">
          {/* Call 911 Button - Now shows confirmation modal */}
          <Button
            variant="destructive"
            size="sm"
            onClick={() => setShow911Modal(true)}
            className="bg-eddie-red hover:bg-eddie-red/90 text-white font-heading text-xs px-3 py-2 min-h-[44px] min-w-[44px] rounded-lg shadow-md flex items-center gap-1.5"
            aria-label="Emergency: Call 911"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden xs:inline">Call 911</span>
          </Button>

          {/* Site Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-1 text-eddie-graphite font-heading text-sm max-w-[180px] min-h-[44px] px-2"
              >
                <span className="truncate">{currentSite.site_name}</span>
                <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-[220px]">
              {sites.map((site) => (
                <DropdownMenuItem
                  key={site.site_id}
                  onClick={() => setCurrentSite(site)}
                  className="flex items-center justify-between min-h-[44px] cursor-pointer"
                >
                  <span className="truncate">{site.site_name}</span>
                  {currentSite.site_id === site.site_id && <Check className="w-4 h-4 text-eddie-ocean" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Eddie Logo */}
          <EddieLogo className="h-8 w-auto" />
        </div>
      </header>

      {show911Modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100]">
          <div className="bg-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h2 className="text-lg font-heading text-eddie-red">Call 911?</h2>
            <p className="text-sm text-muted-foreground">
              You are about to initiate an emergency call to 911. Only proceed if there is a real emergency at your pool
              or property.
            </p>
            <p className="text-xs text-muted-foreground">
              Note: This is a UI prototype. In the live app, this will connect to emergency services.
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setShow911Modal(false)} className="flex-1 h-12 rounded-xl">
                Cancel
              </Button>
              <Button
                onClick={() => setShow911Modal(false)}
                className="flex-1 h-12 rounded-xl bg-eddie-red hover:bg-eddie-red/90 text-white font-semibold"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 911
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
