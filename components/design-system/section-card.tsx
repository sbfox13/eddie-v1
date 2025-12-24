import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface SectionCardProps {
  title: string
  children: ReactNode
  className?: string
  action?: ReactNode
}

export function SectionCard({ title, children, className, action }: SectionCardProps) {
  return (
    <section className={cn("bg-card rounded-xl shadow-sm border border-border/50", className)}>
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h2 className="font-heading text-base text-eddie-graphite">{title}</h2>
        {action}
      </div>
      <div className="px-4 pb-4">{children}</div>
    </section>
  )
}
