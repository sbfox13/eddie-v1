"use client"

import { useState } from "react"
import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Globe, Instagram, Youtube } from "lucide-react"

function SocialContent() {
  const [toast, setToast] = useState<string | null>(null)

  const handleClick = (platform: string) => {
    setToast(`Opens external link to ${platform}`)
    setTimeout(() => setToast(null), 2000)
  }

  const socialLinks = [
    {
      id: "website",
      title: "Eddie Website",
      subtitle: "www.eddie.com",
      icon: Globe,
      color: "ocean",
    },
    {
      id: "instagram",
      title: "Instagram",
      subtitle: "@eddiepool",
      icon: Instagram,
      color: "pink-500",
    },
    {
      id: "youtube",
      title: "YouTube",
      subtitle: "Eddie Pool Safety",
      icon: Youtube,
      color: "red-500",
    },
  ]

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Social Media</h1>
          <p className="text-sm text-muted-foreground">Connect with Eddie online</p>
        </div>
      </div>

      {/* Social Links */}
      <SectionCard>
        <div className="space-y-3">
          {socialLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleClick(link.title)}
              className="w-full flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border/30 active:bg-muted text-left"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  link.color === "ocean"
                    ? "bg-ocean/10"
                    : link.color === "pink-500"
                      ? "bg-pink-500/10"
                      : "bg-red-500/10"
                }`}
              >
                <link.icon
                  className={`w-6 h-6 ${
                    link.color === "ocean" ? "text-ocean" : link.color === "pink-500" ? "text-pink-500" : "text-red-500"
                  }`}
                />
              </div>
              <div>
                <p className="font-medium text-foreground">{link.title}</p>
                <p className="text-sm text-muted-foreground">{link.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </SectionCard>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-24 left-4 right-4 bg-foreground text-background px-4 py-3 rounded-xl text-sm font-medium text-center shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}

export default function SocialPage() {
  return (
    <AppShell>
      <SocialContent />
    </AppShell>
  )
}
