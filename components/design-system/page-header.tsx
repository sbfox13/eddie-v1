import type { ReactNode } from "react"
import { BackButton } from "./back-button"

interface PageHeaderProps {
  title: string
  showBack?: boolean
  fallbackHref?: string
  action?: ReactNode
}

export function PageHeader({ title, showBack = false, fallbackHref, action }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-card border-b border-border/50">
      <div className="flex items-center gap-2">
        {showBack && <BackButton fallbackHref={fallbackHref} />}
        <h1 className="font-heading text-lg text-eddie-graphite">{title}</h1>
      </div>
      {action}
    </div>
  )
}
