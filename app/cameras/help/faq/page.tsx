"use client"

import { AppShell } from "@/components/app-shell"
import { ArrowLeft, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FAQPage() {
  const faqs = [
    {
      question: "How do I add a new camera?",
      answer:
        "Navigate to the Cameras tab and tap 'Add Camera'. Follow the on-screen instructions to pair your camera.",
    },
    {
      question: "Why is my camera showing as offline?",
      answer:
        "Check your camera's power connection and WiFi/ethernet connection. Ensure your network is functioning properly.",
    },
    {
      question: "What do the different modes mean?",
      answer:
        "Swim mode enables full monitoring, Standby mode reduces sensitivity, and Off mode disables AI monitoring.",
    },
    {
      question: "How do I view recorded footage?",
      answer: "Tap on any event in the Events tab to view the associated footage and details.",
    },
  ]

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
            <h1 className="font-heading text-lg text-eddie-graphite">FAQ</h1>
            <p className="text-sm text-muted-foreground">Frequently asked questions</p>
          </div>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-xl border border-border/50 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
                <p className="text-sm font-medium text-eddie-graphite pr-4">{faq.question}</p>
                <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              </div>
              <div className="px-4 py-3">
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
