"use client"

import { use } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { useNotifications } from "@/contexts/notifications-context"
import { Newspaper, Clock, ExternalLink } from "lucide-react"
import { formatDateTime } from "@/lib/format"

// Placeholder news content
const NEWS_CONTENT: Record<string, { headline: string; body: string[] }> = {
  notif_012: {
    headline: "New AI Model 2.4.1 Released – Improved Detection Accuracy",
    body: [
      "We're excited to announce the release of AI Model 2.4.1, featuring significant improvements to detection accuracy and reduced false positives.",
      "### What's New",
      "The latest model includes enhanced child detection capabilities, better handling of low-light conditions, and improved pet vs. human differentiation.",
      "### Automatic Updates",
      "All cameras connected to Eddie will automatically receive this update over the next 48 hours. No action is required on your part.",
      "### Performance Improvements",
      "In our testing, the new model showed a 15% improvement in detection accuracy and a 23% reduction in false positive alerts.",
    ],
  },
  notif_013: {
    headline: "Summer Safety Tips: Keep Your Pool Secure",
    body: [
      "As temperatures rise, pool activity increases. Here are essential safety tips to keep your family protected this summer.",
      "### Layer Your Protection",
      "Eddie's AI monitoring works best as part of a comprehensive safety approach. Combine it with physical barriers, pool covers, and adult supervision.",
      "### Set the Right Mode",
      "Remember to set your pool to 'Swim' mode during authorized swimming sessions and 'Standby' when the pool is not in use.",
      "### Regular Check-ins",
      "Review your camera feeds weekly to ensure clear visibility and proper angles. Clean camera lenses monthly for optimal performance.",
      "### Emergency Preparedness",
      "Keep emergency numbers posted near the pool and ensure all family members know how to respond to alerts.",
    ],
  },
  notif_014: {
    headline: "Scheduled Maintenance: June 20th, 2-4 AM CT",
    body: [
      "We will be performing scheduled maintenance on our servers on June 20th from 2:00 AM to 4:00 AM Central Time.",
      "### What to Expect",
      "During this maintenance window, you may experience brief interruptions to app notifications. Your cameras will continue to record locally.",
      "### No Action Required",
      "This maintenance is part of our regular system updates to ensure optimal performance and security.",
      "### Questions?",
      "If you have any concerns, please contact our support team through the Help section in the app.",
    ],
  },
}

export default function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  return (
    <AppShell>
      <NewsDetailContent notificationId={id} />
    </AppShell>
  )
}

function NewsDetailContent({ notificationId }: { notificationId: string }) {
  const router = useRouter()
  const { getNotificationById } = useNotifications()

  const notification = getNotificationById(notificationId)

  if (!notification || notification.notification_type !== "News") {
    return (
      <div className="flex flex-col h-full">
        <Breadcrumb label="Events" backHref="/events" />
        <div className="flex flex-col items-center justify-center flex-1 p-4">
          <Newspaper className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="font-heading text-lg text-eddie-graphite mb-2">News Not Found</h2>
          <p className="text-sm text-muted-foreground mb-4">This article may have been removed.</p>
          <button
            onClick={() => router.push("/events")}
            className="px-4 py-2 bg-eddie-ocean text-white rounded-lg text-sm font-medium"
          >
            Go to Events
          </button>
        </div>
      </div>
    )
  }

  const content = NEWS_CONTENT[notificationId] || {
    headline: notification.headline || "News from Eddie",
    body: [
      "This is a placeholder news article. The full content will be available soon.",
      "### Stay Tuned",
      "Check back later for more updates from the Eddie team.",
    ],
  }

  return (
    <div className="flex flex-col h-full">
      <Breadcrumb label="Events" backHref="/events" />

      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="bg-eddie-ocean/10 rounded-xl p-4 border border-eddie-ocean/20">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-eddie-ocean/20 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-eddie-ocean" />
            </div>
            <h1 className="font-heading text-lg text-eddie-graphite">News from Eddie</h1>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {formatDateTime(notification.triggered_at)}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 pb-6">
        {/* Article Content */}
        <div className="bg-card rounded-xl border border-border/50 p-4">
          <h2 className="font-heading text-xl text-eddie-graphite mb-4">{content.headline}</h2>

          <div className="space-y-4 text-sm text-eddie-graphite leading-relaxed">
            {content.body.map((paragraph, idx) => {
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={idx} className="font-heading text-base text-eddie-graphite mt-6 mb-2">
                    {paragraph.replace("### ", "")}
                  </h3>
                )
              }
              return <p key={idx}>{paragraph}</p>
            })}
          </div>

          {/* Learn More Button */}
          <button className="mt-6 flex items-center gap-2 text-eddie-ocean font-medium text-sm hover:underline">
            <ExternalLink className="w-4 h-4" />
            Learn more
          </button>
        </div>
      </div>
    </div>
  )
}
