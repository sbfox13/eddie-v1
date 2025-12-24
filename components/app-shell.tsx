"use client"

import type { ReactNode } from "react"
import { GlobalHeader } from "./global-header"
import { BottomTabs } from "./bottom-tabs"
import { SiteProvider } from "@/contexts/site-context"

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <SiteProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <GlobalHeader />
        <main className="flex-1 pb-20 overflow-y-auto">{children}</main>
        <BottomTabs />
      </div>
    </SiteProvider>
  )
}
