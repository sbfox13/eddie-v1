"use client"

import { useParams, useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, AlertTriangle } from "lucide-react"
import { useState } from "react"
import { placeholderNotifications } from "@/lib/placeholder-data"
import { formatDateTime, getCameraById, getSiteById } from "@/lib/data-helpers"

export default function PlaybackPage() {
  return (
    <AppShell>
      <PlaybackContent />
    </AppShell>
  )
}

function PlaybackContent() {
  const params = useParams()
  const router = useRouter()
  const notificationId = params.id as string

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(60) // Start at alert moment (60 seconds in)

  const notification = placeholderNotifications.find((n) => n.notification_id === notificationId)

  if (!notification) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4">
        <AlertTriangle className="w-12 h-12 text-muted-foreground mb-4" />
        <h2 className="font-heading text-lg text-eddie-graphite mb-2">Playback Not Found</h2>
        <button
          onClick={() => router.back()}
          className="px-4 py-2 bg-eddie-ocean text-white rounded-lg text-sm font-medium"
        >
          Go Back
        </button>
      </div>
    )
  }

  const camera = getCameraById(notification.camera_id)
  const site = getSiteById(notification.site_id)

  // Total duration: 60s pre + 120s post = 180s
  const totalDuration = 180
  const alertMoment = 60

  const formatPlaybackTime = (seconds: number) => {
    const relative = seconds - alertMoment
    const sign = relative >= 0 ? "+" : ""
    const absSeconds = Math.abs(relative)
    const mins = Math.floor(absSeconds / 60)
    const secs = absSeconds % 60
    return `${sign}${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <div className="flex flex-col h-full bg-eddie-graphite">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-white">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="font-heading text-base text-white">Playback</h1>
          <p className="text-xs text-white/60">
            {camera?.camera_name} · {site?.site_name}
          </p>
        </div>
      </div>

      {/* Video Placeholder */}
      <div className="flex-1 relative flex items-center justify-center">
        <div className="w-full aspect-video bg-black/50 flex items-center justify-center">
          <div className="text-center">
            <Play className="w-16 h-16 text-white/30 mx-auto mb-2" />
            <p className="text-white/50 text-sm">Video playback placeholder</p>
          </div>
        </div>

        {/* Alert Moment Indicator */}
        {currentTime >= alertMoment - 2 && currentTime <= alertMoment + 2 && (
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-eddie-coral rounded-full flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-medium">Alert Detected</span>
          </div>
        )}
      </div>

      {/* Timeline */}
      <div className="px-4 py-4 space-y-3">
        {/* Time display */}
        <div className="flex items-center justify-between text-white/80 text-xs">
          <span>-1:00</span>
          <span className="font-medium">{formatPlaybackTime(currentTime)}</span>
          <span>+2:00</span>
        </div>

        {/* Progress bar */}
        <div className="relative h-2 bg-white/20 rounded-full">
          {/* Alert marker */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-1 h-4 bg-eddie-coral rounded-full"
            style={{ left: `${(alertMoment / totalDuration) * 100}%` }}
          />
          {/* Progress */}
          <div
            className="h-full bg-eddie-ocean rounded-full transition-all"
            style={{ width: `${(currentTime / totalDuration) * 100}%` }}
          />
          {/* Scrubber */}
          <input
            type="range"
            min={0}
            max={totalDuration}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Labels */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/50">60s Pre-buffer</span>
          <span className="text-eddie-coral font-medium">Alert</span>
          <span className="text-white/50">120s Post-event</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 pt-2">
          <button
            onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-full bg-eddie-ocean flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </button>

          <button
            onClick={() => setCurrentTime(Math.min(totalDuration, currentTime + 10))}
            className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Alert Info */}
      <div className="px-4 pb-6">
        <div className="bg-eddie-coral/20 rounded-xl p-4 border border-eddie-coral/30">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-eddie-coral" />
            <div>
              <p className="text-white font-medium">{notification.alert_type}</p>
              <p className="text-white/60 text-xs">{formatDateTime(notification.triggered_at)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
