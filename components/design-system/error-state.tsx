"use client"

import { cn } from "@/lib/utils"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  title = "Something went wrong",
  description = "We couldn't load this content. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-8 px-4 text-center", className)}>
      <div className="w-12 h-12 rounded-full bg-eddie-red/10 flex items-center justify-center mb-3">
        <AlertTriangle className="w-6 h-6 text-eddie-red" />
      </div>
      <h3 className="font-heading text-sm text-eddie-graphite mb-1">{title}</h3>
      <p className="text-xs text-muted-foreground max-w-[200px] mb-4">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="min-h-[44px] bg-transparent">
          Try Again
        </Button>
      )}
    </div>
  )
}
