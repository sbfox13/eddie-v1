"use client"

import { AppShell } from "@/components/app-shell"
import { SectionCard } from "@/components/design-system/section-card"
import { Breadcrumb } from "@/components/breadcrumb"
import { useToast } from "@/hooks/use-toast"
import { FileText, CreditCard, Download } from "lucide-react"

// UI only placeholder - Invoice History page with Stripe portal placeholder
// Backend integration: None - button shows toast only

function InvoiceHistoryContent() {
  const { toast } = useToast()

  const handleOpenPortal = () => {
    toast({
      title: "Placeholder only",
      description: "Stripe Customer Portal integration not implemented",
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Breadcrumb label="Plan and Billing" backHref="/settings/billing" />

      <div className="px-4 py-4 space-y-4 pb-24">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-heading text-eddie-graphite">Invoice History</h1>
          <p className="text-sm text-muted-foreground mt-1">Billing handled by Stripe</p>
        </div>

        {/* Stripe Customer Portal Placeholder */}
        <SectionCard title="Stripe Customer Portal Placeholder">
          <div className="space-y-4">
            {/* Placeholder Items */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <FileText className="w-5 h-5 text-eddie-ocean" />
              <span className="text-sm text-eddie-graphite">View invoices</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <Download className="w-5 h-5 text-eddie-ocean" />
              <span className="text-sm text-eddie-graphite">Download receipts</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
              <CreditCard className="w-5 h-5 text-eddie-ocean" />
              <span className="text-sm text-eddie-graphite">Update payment details</span>
            </div>

            {/* Action Button */}
            <button
              onClick={handleOpenPortal}
              className="w-full h-12 rounded-xl bg-eddie-ocean text-white font-medium active:bg-eddie-ocean/90 transition-colors"
            >
              Open Stripe Portal
            </button>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}

export default function InvoiceHistoryPage() {
  return (
    <AppShell>
      <InvoiceHistoryContent />
    </AppShell>
  )
}
