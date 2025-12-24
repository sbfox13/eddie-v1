"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Gift, ChevronRight } from "lucide-react"

const promotions = [
  {
    id: "promo_001",
    title: "Refer a Friend",
    description: "Get one month free when you refer a friend to Eddie",
    status: "Active",
  },
  {
    id: "promo_002",
    title: "Summer Safety Campaign",
    description: "Join our community initiative for pool safety awareness",
    status: "Coming Soon",
  },
  {
    id: "promo_003",
    title: "Multi-Site Discount",
    description: "Save 15% when you add a second location to your account",
    status: "Active",
  },
]

function PromotionsContent() {
  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Promotions</h1>
          <p className="text-sm text-muted-foreground">Available programs and offers</p>
        </div>
      </div>

      {/* Promotions List */}
      <SectionCard>
        <div className="space-y-3">
          {promotions.map((promo) => (
            <Link
              key={promo.id}
              href={`/settings/promotions/${promo.id}`}
              className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border/30 active:bg-muted"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <Gift className="w-6 h-6 text-amber-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-foreground truncate">{promo.title}</p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                      promo.status === "Active" ? "bg-surf/20 text-surf" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {promo.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{promo.description}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  )
}

export default function PromotionsPage() {
  return (
    <AppShell>
      <PromotionsContent />
    </AppShell>
  )
}
