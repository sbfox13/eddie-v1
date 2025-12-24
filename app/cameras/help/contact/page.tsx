"use client"

import { AppShell } from "@/components/app-shell"
import { ArrowLeft, Mail, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ContactSupportPage() {
  return (
    <AppShell>
      <div className="px-4 py-4 space-y-4">
        {/* Page header */}
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/cameras/help">
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-heading text-lg text-eddie-graphite">Contact Support</h1>
            <p className="text-sm text-muted-foreground">Get in touch with our team</p>
          </div>
        </div>

        {/* Contact options */}
        <div className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
          <div className="divide-y divide-border/50">
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-eddie-ocean" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-eddie-graphite">support@eddiesafety.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-eddie-ocean" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="text-sm font-medium text-eddie-graphite">1-800-EDDIE-AI</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-eddie-ocean" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Support Hours</p>
                <p className="text-sm font-medium text-eddie-graphite">Monday - Friday, 8am - 6pm CT</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional note */}
        <div className="bg-muted/50 rounded-xl p-4">
          <p className="text-xs text-muted-foreground text-center">
            For emergency situations, please call 911 directly. Our support team is available for product and technical
            assistance only.
          </p>
        </div>
      </div>
    </AppShell>
  )
}
