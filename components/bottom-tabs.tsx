"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Camera, Bell, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/cameras", label: "Cameras", icon: Camera },
  { href: "/events", label: "Events", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function BottomTabs() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          const active = isActive(tab.href)
          const Icon = tab.icon
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center min-w-[64px] min-h-[56px] px-3 py-2 rounded-lg transition-colors",
                active ? "text-eddie-ocean" : "text-muted-foreground hover:text-eddie-graphite",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon className={cn("w-6 h-6 mb-0.5", active && "stroke-[2.5px]")} />
              <span className={cn("text-xs", active ? "font-semibold" : "font-medium")}>{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
