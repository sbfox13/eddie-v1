"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Site } from "@/lib/types"
import { getCurrentGroup, getSitesForGroup } from "@/lib/data-helpers"

interface SiteContextType {
  sites: Site[]
  currentSite: Site
  setCurrentSite: (site: Site) => void
  currentGroupId: string
}

const SiteContext = createContext<SiteContextType | undefined>(undefined)

export function SiteProvider({ children }: { children: ReactNode }) {
  const group = getCurrentGroup()
  const sites = getSitesForGroup(group.group_id)
  const [currentSite, setCurrentSite] = useState<Site>(sites[0])

  return (
    <SiteContext.Provider
      value={{
        sites,
        currentSite,
        setCurrentSite,
        currentGroupId: group.group_id,
      }}
    >
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  const context = useContext(SiteContext)
  if (!context) {
    throw new Error("useSite must be used within a SiteProvider")
  }
  return context
}
