"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

interface BreadcrumbProps {
  label: string
  backHref?: string
  pathSegments?: { label: string; href?: string }[]
}

export function Breadcrumb({ label, backHref, pathSegments }: BreadcrumbProps) {
  const router = useRouter()

  const handleBack = () => {
    if (backHref) {
      router.push(backHref)
    } else {
      router.back()
    }
  }

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-muted/30 border-b border-border/50">
      <button
        onClick={handleBack}
        className="flex items-center gap-1.5 text-eddie-ocean text-sm font-medium active:opacity-70 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{label}</span>
      </button>
      {pathSegments && pathSegments.length > 0 && (
        <div className="flex items-center gap-1 text-sm text-muted-foreground overflow-hidden">
          {pathSegments.map((segment, idx) => (
            <span key={idx} className="flex items-center gap-1">
              <span className="text-muted-foreground/50">/</span>
              {segment.href ? (
                <button
                  onClick={() => router.push(segment.href!)}
                  className="text-eddie-ocean hover:underline truncate max-w-[100px]"
                >
                  {segment.label}
                </button>
              ) : (
                <span className="truncate max-w-[100px]">{segment.label}</span>
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
