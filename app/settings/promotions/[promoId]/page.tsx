"use client"

import { use } from "react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { SectionCard } from "@/components/design-system/section-card"
import Link from "next/link"
import { ArrowLeft, Gift, Share2 } from "lucide-react"

const promotions: Record<string, { title: string; description: string; details: string; status: string }> = {
  promo_001: {
    title: "Refer a Friend",
    description: "Get one month free when you refer a friend to Eddie",
    details:
      "Share your unique referral link with friends and family. When they sign up for Eddie and complete their first month, you'll both receive one month of service free. There's no limit to how many friends you can refer!",
    status: "Active",
  },
  promo_002: {
    title: "Summer Safety Campaign",
    description: "Join our community initiative for pool safety awareness",
    details:
      "This summer, Eddie is partnering with local communities to promote pool safety awareness. Participants will receive exclusive Eddie merchandise, early access to new features, and the opportunity to be featured in our safety awareness materials.",
    status: "Coming Soon",
  },
  promo_003: {
    title: "Multi-Site Discount",
    description: "Save 15% when you add a second location to your account",
    details:
      "Protecting multiple pools? Add a second location to your Eddie account and save 15% on your total monthly bill. This discount applies to all additional sites beyond your first location.",
    status: "Active",
  },
}

function PromoDetailsContent({ promoId }: { promoId: string }) {
  const promo = promotions[promoId]

  if (!promo) {
    return (
      <div className="px-4 py-4">
        <p className="text-muted-foreground">Promotion not found</p>
      </div>
    )
  }

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings/promotions" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">{promo.title}</h1>
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              promo.status === "Active" ? "bg-surf/20 text-surf" : "bg-muted text-muted-foreground"
            }`}
          >
            {promo.status}
          </span>
        </div>
      </div>

      {/* Promo Card */}
      <div className="p-6 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <Gift className="w-8 h-8 text-amber-500" />
          </div>
          <div>
            <p className="font-bold text-lg text-foreground">{promo.title}</p>
            <p className="text-sm text-muted-foreground">{promo.description}</p>
          </div>
        </div>
      </div>

      {/* Details */}
      <SectionCard title="About This Promotion">
        <p className="text-sm text-muted-foreground leading-relaxed">{promo.details}</p>
      </SectionCard>

      {/* Action */}
      {promo.status === "Active" && (
        <Button className="w-full h-12 bg-ocean hover:bg-ocean/90 text-white font-medium rounded-xl">
          <Share2 className="w-5 h-5 mr-2" />
          Share Promotion
        </Button>
      )}
    </div>
  )
}

export default function PromoDetailsPage({ params }: { params: Promise<{ promoId: string }> }) {
  const { promoId } = use(params)
  return (
    <AppShell>
      <PromoDetailsContent promoId={promoId} />
    </AppShell>
  )
}
