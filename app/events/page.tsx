"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { useSite } from "@/contexts/site-context"
import { useNotifications } from "@/contexts/notifications-context"
import { NotificationCard } from "@/components/notification-card"
import { ChevronDown, Check, Bell } from "lucide-react"
import { formatDateTime } from "@/lib/format"
import type { Notification } from "@/lib/types"
import { cn } from "@/lib/utils"

type DateFilter =
  | "all"
  | "today"
  | "yesterday"
  | "this-week"
  | "last-week"
  | "this-month"
  | "last-month"
  | "this-year"
  | "older"

type TypeFilter =
  | "Unauthorized Access – Adult"
  | "Unauthorized Access – Child"
  | "Unauthorized Access – Person"
  | "Unauthorized Access – Pet"
  | "Possible Drowning"
  | "CPR in Progress"
  | "Mode Change"
  | "News"

const DATE_OPTIONS: { value: DateFilter; label: string }[] = [
  { value: "all", label: "All Time" },
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "this-week", label: "This Week" },
  { value: "last-week", label: "Last Week" },
  { value: "this-month", label: "This Month" },
  { value: "last-month", label: "Last Month" },
  { value: "this-year", label: "This Year" },
  { value: "older", label: "Older" },
]

const TYPE_OPTIONS: { value: TypeFilter; label: string }[] = [
  { value: "Unauthorized Access – Adult", label: "Unauthorized Access – Adult" },
  { value: "Unauthorized Access – Child", label: "Unauthorized Access – Child" },
  { value: "Unauthorized Access – Person", label: "Unauthorized Access – Person" },
  { value: "Unauthorized Access – Pet", label: "Unauthorized Access – Pet" },
  { value: "Possible Drowning", label: "Possible Drowning" },
  { value: "CPR in Progress", label: "CPR in Progress" },
  { value: "Mode Change", label: "Mode Change" },
  { value: "News", label: "News" },
]

export default function EventsPage() {
  return (
    <AppShell>
      <EventsContent />
    </AppShell>
  )
}

function EventsContent() {
  const router = useRouter()
  const { currentSite } = useSite()
  const { notifications } = useNotifications()
  const scrollRef = useRef<HTMLDivElement>(null)

  const [dateFilter, setDateFilter] = useState<DateFilter>("all")
  const [typeFilters, setTypeFilters] = useState<Set<TypeFilter>>(new Set())
  const [showDateDropdown, setShowDateDropdown] = useState(false)
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)

  // Reset scroll position when site changes
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0)
  }, [currentSite.site_id])

  const allNotifications = useMemo(() => {
    return notifications
      .filter((n) => n.site_id === currentSite.site_id)
      .sort((a, b) => new Date(b.triggered_at).getTime() - new Date(a.triggered_at).getTime())
  }, [notifications, currentSite.site_id])

  const unacknowledgedAlerts = allNotifications.filter(
    (n) => n.notification_type === "AI Alert" && n.acknowledged_at === null,
  )

  const mostRecentTimestamp = allNotifications.length > 0 ? allNotifications[0].triggered_at : null

  // Filter notifications
  const filteredNotifications = useMemo(() => {
    return allNotifications.filter((notification) => {
      // Date filter
      if (dateFilter !== "all") {
        const triggered = new Date(notification.triggered_at)
        const now = new Date()
        const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const startOfYesterday = new Date(startOfToday.getTime() - 86400000)
        const startOfWeek = new Date(startOfToday.getTime() - startOfToday.getDay() * 86400000)
        const startOfLastWeek = new Date(startOfWeek.getTime() - 7 * 86400000)
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
        const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
        const startOfYear = new Date(now.getFullYear(), 0, 1)

        switch (dateFilter) {
          case "today":
            if (triggered < startOfToday) return false
            break
          case "yesterday":
            if (triggered < startOfYesterday || triggered >= startOfToday) return false
            break
          case "this-week":
            if (triggered < startOfWeek) return false
            break
          case "last-week":
            if (triggered < startOfLastWeek || triggered >= startOfWeek) return false
            break
          case "this-month":
            if (triggered < startOfMonth) return false
            break
          case "last-month":
            if (triggered < startOfLastMonth || triggered >= startOfMonth) return false
            break
          case "this-year":
            if (triggered < startOfYear) return false
            break
          case "older":
            if (triggered >= startOfYear) return false
            break
        }
      }

      // Type filter
      if (typeFilters.size > 0) {
        let matches = false
        for (const filter of typeFilters) {
          if (filter === "Mode Change" && notification.notification_type === "Mode Change") {
            matches = true
            break
          }
          if (filter === "News" && notification.notification_type === "News") {
            matches = true
            break
          }
          if (notification.notification_type === "AI Alert" && notification.alert_type === filter) {
            matches = true
            break
          }
        }
        if (!matches) return false
      }

      return true
    })
  }, [allNotifications, dateFilter, typeFilters])

  const toggleTypeFilter = (type: TypeFilter) => {
    setTypeFilters((prev) => {
      const next = new Set(prev)
      if (next.has(type)) {
        next.delete(type)
      } else {
        next.add(type)
      }
      return next
    })
  }

  const clearFilters = () => {
    setDateFilter("all")
    setTypeFilters(new Set())
  }

  const hasActiveFilters = dateFilter !== "all" || typeFilters.size > 0

  const handleNotificationTap = (notification: Notification) => {
    if (notification.notification_type === "AI Alert") {
      router.push(`/events/alert/${notification.notification_id}`)
    } else if (notification.notification_type === "Mode Change") {
      router.push(`/events/mode/${notification.notification_id}`)
    } else {
      router.push(`/events/news/${notification.notification_id}`)
    }
  }

  return (
    <div ref={scrollRef} className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="font-heading text-xl text-eddie-graphite">Events</h1>
        <p className="text-sm text-muted-foreground">Alerts, mode changes, and updates for this site.</p>

        {/* Summary Row */}
        <div className="flex gap-3 mt-3">
          <div className="flex-1 bg-card rounded-lg p-2.5 border border-border/50">
            <p className="text-xs text-muted-foreground">Total</p>
            <p className="text-lg font-semibold text-eddie-graphite">{allNotifications.length}</p>
          </div>
          <div className="flex-1 bg-card rounded-lg p-2.5 border border-border/50">
            <p className="text-xs text-muted-foreground">Unacknowledged</p>
            <p className="text-lg font-semibold text-eddie-coral">{unacknowledgedAlerts.length}</p>
          </div>
          <div className="flex-1 bg-card rounded-lg p-2.5 border border-border/50">
            <p className="text-xs text-muted-foreground">Most Recent</p>
            <p className="text-xs font-medium text-eddie-graphite mt-0.5">
              {mostRecentTimestamp ? formatDateTime(mostRecentTimestamp) : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Filter Bar */}
      <div className="sticky top-0 z-10 bg-background px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          {/* Date Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowDateDropdown(!showDateDropdown)
                setShowTypeDropdown(false)
              }}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border transition-colors",
                dateFilter !== "all"
                  ? "bg-eddie-ocean text-white border-eddie-ocean"
                  : "bg-card text-eddie-graphite border-border/50 hover:border-eddie-ocean/50",
              )}
            >
              Date
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {showDateDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowDateDropdown(false)} />
                <div className="absolute top-full left-0 mt-1 bg-card rounded-xl border border-border shadow-lg z-20 min-w-[160px] py-1 max-h-64 overflow-auto">
                  {DATE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setDateFilter(option.value)
                        setShowDateDropdown(false)
                      }}
                      className={cn(
                        "w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors",
                        dateFilter === option.value
                          ? "bg-eddie-ocean/10 text-eddie-ocean"
                          : "text-eddie-graphite hover:bg-muted/50",
                      )}
                    >
                      {option.label}
                      {dateFilter === option.value && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Type Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowTypeDropdown(!showTypeDropdown)
                setShowDateDropdown(false)
              }}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium border transition-colors",
                typeFilters.size > 0
                  ? "bg-eddie-ocean text-white border-eddie-ocean"
                  : "bg-card text-eddie-graphite border-border/50 hover:border-eddie-ocean/50",
              )}
            >
              Type {typeFilters.size > 0 && `(${typeFilters.size})`}
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {showTypeDropdown && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowTypeDropdown(false)} />
                <div className="absolute top-full left-0 mt-1 bg-card rounded-xl border border-border shadow-lg z-20 min-w-[240px] py-1 max-h-80 overflow-auto">
                  {TYPE_OPTIONS.map((option) => {
                    const isSelected = typeFilters.has(option.value)
                    return (
                      <button
                        key={option.value}
                        onClick={() => toggleTypeFilter(option.value)}
                        className={cn(
                          "w-full px-4 py-2.5 text-left text-sm flex items-center justify-between transition-colors",
                          isSelected ? "bg-eddie-ocean/10 text-eddie-ocean" : "text-eddie-graphite hover:bg-muted/50",
                        )}
                      >
                        <span className="truncate pr-2">{option.label}</span>
                        {isSelected && <Check className="w-4 h-4 flex-shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button onClick={clearFilters} className="text-xs text-eddie-ocean font-medium px-2 py-1 hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Events List */}
      <div className="flex-1 px-4 py-4 overflow-auto">
        {filteredNotifications.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification.notification_id}
                notification={notification}
                showDismiss={false}
                onPress={() => handleNotificationTap(notification)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-heading text-lg text-eddie-graphite mb-1">No events found</h3>
            <p className="text-sm text-muted-foreground mb-4">Try changing filters or check a different date range.</p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-2 bg-eddie-ocean text-white rounded-lg text-sm font-medium active:scale-[0.98] transition-transform"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
