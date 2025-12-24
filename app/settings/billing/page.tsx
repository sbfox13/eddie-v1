"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import { getCurrentGroup, getUserById } from "@/lib/data-helpers"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, FileText, ChevronRight, Check } from "lucide-react"

// UI only placeholder - Plan and Billing screen
// Backend integration: None - no real payments, plan changes are visual only

function BillingContent() {
  const router = useRouter()
  const group = getCurrentGroup()
  const primaryAdmin = getUserById(group.primary_admin_id)

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "$19.99",
      features: ["One site", "One camera", "Standby mode alerts", "Events timeline", "Email notifications"],
    },
    {
      id: "plus",
      name: "Plus",
      price: "$29.99",
      features: [
        "One site",
        "Up to two cameras",
        "Standby and Swim mode",
        "Push notifications",
        "Learning Center access",
      ],
    },
    {
      id: "pro",
      name: "Pro",
      price: "$49.99",
      features: [
        "One site",
        "Up to four cameras",
        "Standby and Swim mode",
        "Text message notifications",
        "Advanced event details and playback placeholders",
      ],
    },
    {
      id: "commercial",
      name: "Commercial",
      price: "Starting at $199",
      features: [
        "Multiple sites",
        "Multi user management",
        "Commercial reporting placeholders",
        "Priority support placeholder",
        "Install support placeholder",
      ],
    },
  ]

  const currentPlanId = "pro" // UI only - Pro is marked as current

  return (
    <div className="px-4 py-4 space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/settings" className="p-2 -ml-2 rounded-lg active:bg-muted">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-foreground">Plan and Billing</h1>
          <p className="text-sm text-muted-foreground">Manage your subscription</p>
        </div>
      </div>

      <SectionCard title="Plans">
        <div className="grid grid-cols-1 gap-3">
          {plans.map((plan) => {
            const isCurrent = plan.id === currentPlanId
            const isDowngrade = ["basic", "plus"].includes(plan.id) && currentPlanId === "pro"
            const isUpgrade = plan.id === "commercial" && currentPlanId === "pro"

            return (
              <div
                key={plan.id}
                className={`p-4 rounded-xl border-2 ${
                  isCurrent ? "border-eddie-ocean bg-eddie-ocean/5" : "border-border/30 bg-muted/30"
                }`}
              >
                {/* Plan Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-eddie-graphite">{plan.name}</h3>
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-full bg-eddie-ocean text-white text-xs font-medium">
                          Current Plan
                        </span>
                      )}
                    </div>
                    <p className="text-xl font-bold text-eddie-ocean mt-1">
                      {plan.price}
                      {plan.id !== "commercial" && (
                        <span className="text-sm text-muted-foreground font-normal"> /month</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-eddie-teal mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-eddie-graphite">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                {isCurrent ? (
                  <button
                    disabled
                    className="w-full h-11 rounded-lg bg-muted text-muted-foreground font-medium text-sm"
                  >
                    Current Plan
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      router.push(
                        `/settings/billing/manage?plan=${plan.id}&action=${isUpgrade ? "upgrade" : isDowngrade ? "downgrade" : "change"}`,
                      )
                    }
                    className="w-full h-11 rounded-lg bg-eddie-ocean text-white font-medium text-sm active:bg-eddie-ocean/90 transition-colors"
                  >
                    {isUpgrade ? "Upgrade" : isDowngrade ? "Downgrade" : "Select Plan"}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </SectionCard>

      {/* Billing Owner */}
      <SectionCard title="Billing Owner">
        <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border/30">
          <div>
            <p className="font-medium text-foreground">
              {primaryAdmin ? `${primaryAdmin.first_name} ${primaryAdmin.last_name}` : "Unknown"}
            </p>
            <p className="text-sm text-muted-foreground">{primaryAdmin?.user_email}</p>
          </div>
          <span className="text-xs px-2 py-1 rounded-full bg-eddie-ocean/20 text-eddie-ocean">Primary Admin</span>
        </div>
      </SectionCard>

      <SectionCard title="Invoice History">
        <button
          onClick={() => router.push("/settings/billing/invoices")}
          className="w-full p-4 rounded-xl bg-muted/50 border border-border/30 flex items-center justify-between active:bg-muted transition-colors"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-eddie-ocean" />
            <div className="text-left">
              <p className="font-medium text-eddie-graphite">Invoice History</p>
              <p className="text-sm text-muted-foreground">View past invoices and receipts</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </SectionCard>
    </div>
  )
}

export default function BillingPage() {
  return (
    <AppShell>
      <BillingContent />
    </AppShell>
  )
}
