"use client"

import type React from "react"

import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { categories } from "@/lib/learning-center-data"
import { Settings, Shield, HeartPulse, PlayCircle, ChevronRight } from "lucide-react"
import Link from "next/link"

const iconMap: Record<string, React.ReactNode> = {
  settings: <Settings className="w-6 h-6 text-eddie-ocean" />,
  shield: <Shield className="w-6 h-6 text-eddie-teal" />,
  "heart-pulse": <HeartPulse className="w-6 h-6 text-eddie-coral" />,
  "play-circle": <PlayCircle className="w-6 h-6 text-eddie-ocean" />,
}

export default function LearningCenterPage() {
  return (
    <AppShell>
      <Breadcrumb label="Overview" backHref="/" />

      <div className="px-4 py-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-heading text-2xl text-eddie-graphite mb-1">Learning Center</h1>
          <p className="text-sm text-muted-foreground">Product guides, safety education, and emergency skills.</p>
        </div>

        {/* Category Cards */}
        <div className="flex flex-col gap-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/learning-center/${category.slug}`}
              className="bg-card rounded-xl shadow-sm border border-border/50 p-4 flex items-center gap-4 active:bg-muted/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-eddie-sand flex items-center justify-center shrink-0">
                {iconMap[category.icon]}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-heading text-base text-eddie-graphite mb-0.5">{category.title}</h2>
                <p className="text-sm text-muted-foreground">{category.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
