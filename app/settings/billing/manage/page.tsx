"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import { Breadcrumb } from "@/components/breadcrumb"
import { useToast } from "@/hooks/use-toast"
import { useRouter, useSearchParams } from "next/navigation"
import { CreditCard } from "lucide-react"

// UI only placeholder - Manage Subscription page with Stripe checkout placeholder
// Backend integration: None - button shows toast only

function ManageSubscriptionContent() {
  const { toast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()

  const planId = searchParams.get("plan") || ""
  const action = searchParams.get("action") || "change"

  // Plan name mapping
  const planNames: Record<string, string> = {
    basic: "Basic",
    plus: "Plus",
    pro: "Pro",
    commercial: "Commercial",
  }

  const planName = planNames[planId] || "Unknown Plan"
  const actionLabel = action === "upgrade" ? "Upgrade to" : action === "downgrade" ? "Downgrade to" : "Change to"

  const handleContinue = () => {
    toast({
      title: "Placeholder only",
      description: "Stripe Checkout integration not implemented",
    })
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Breadcrumb label="Plan and Billing" backHref="/settings/billing" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-heading text-eddie-graphite">Manage Subscription</h1>
          <p className="text-sm text-muted-foreground mt-1">Billing handled by Stripe</p>
        </div>

        {/* Selected Plan */}
        <div className="p-4 rounded-xl bg-eddie-ocean/10 border border-eddie-ocean/20">
          <p className="text-lg font-bold text-eddie-ocean">
            {actionLabel} {planName}
          </p>
          <p className="text-sm text-muted-foreground mt-1">You will be redirected to Stripe to complete this change</p>
        </div>

        {/* Stripe Checkout Placeholder */}
        <SectionCard title="Stripe Checkout or Customer Portal Placeholder">
          <div className="space-y-4">
            {/* Placeholder Icon */}
            <div className="flex justify-center py-6">
              <div className="w-16 h-16 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <CreditCard className="w-8 h-8 text-eddie-ocean" />
              </div>
            </div>

            <p className="text-sm text-center text-muted-foreground">
              In production, this page would redirect to Stripe Checkout or Customer Portal to complete the subscription
              change.
            </p>

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleContinue}
                className="w-full h-12 rounded-xl bg-eddie-ocean text-white font-medium active:bg-eddie-ocean/90 transition-colors"
              >
                Continue to Stripe
              </button>
              <button
                onClick={handleCancel}
                className="w-full h-12 rounded-xl bg-muted/50 text-eddie-graphite font-medium active:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}

export default function ManageSubscriptionPage() {
  return (
    <AppShell>
      <ManageSubscriptionContent />
    </AppShell>
  )
}
