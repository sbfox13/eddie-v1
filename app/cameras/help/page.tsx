"use client"

import { AppShell } from "@/components/app-shell"
import { ArrowLeft, Wrench, HelpCircle, MessageCircle, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HelpPage() {
  const helpOptions = [
    {
      title: "Troubleshooting Tools",
      description: "Diagnose and fix common issues",
      icon: Wrench,
      href: "/cameras/help/troubleshooting",
    },
    {
      title: "FAQ",
      description: "Frequently asked questions",
      icon: HelpCircle,
      href: "/cameras/help/faq",
    },
    {
      title: "Contact Support",
      description: "Get in touch with our team",
      icon: MessageCircle,
      href: "/cameras/help/contact",
    },
  ]

  return (
    <AppShell>
      <div className="px-4 py-4 space-y-4">
        {/* Page header */}
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/cameras">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-heading text-lg text-eddie-graphite">Help and Support</h1>
            <p className="text-sm text-muted-foreground">Get help with your Eddie system</p>
          </div>
        </div>

        {/* Help options */}
        <div className="space-y-3">
          {helpOptions.map((option) => (
            <Link
              key={option.title}
              href={option.href}
              className="flex items-center justify-between bg-card rounded-xl p-4 border border-border/50 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                  <option.icon className="w-5 h-5 text-eddie-ocean" />
                </div>
                <div>
                  <p className="font-heading text-sm text-eddie-graphite">{option.title}</p>
                  <p className="text-xs text-muted-foreground">{option.description}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
