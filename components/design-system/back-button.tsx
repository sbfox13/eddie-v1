"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface BackButtonProps {
  fallbackHref?: string
}

export function BackButton({ fallbackHref = "/" }: BackButtonProps) {
  const router = useRouter()

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back()
    } else {
      router.push(fallbackHref)
    }
  }

  return (
    <Button variant="ghost" size="icon" onClick={handleBack} className="min-w-[44px] min-h-[44px]" aria-label="Go back">
      <ArrowLeft className="w-5 h-5" />
    </Button>
  )
}
