"use client"

import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { AlertTriangle, RefreshCw } from "lucide-react"

export default function RestartCameraArticle() {
  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <Breadcrumb label="Troubleshooting" backHref="/cameras/help/troubleshooting" />

        <div className="px-4 py-4 space-y-6">
          {/* Article Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-eddie-ocean" />
              </div>
              <h1 className="font-heading text-xl text-eddie-graphite">Restart Camera</h1>
            </div>
            <p className="text-sm text-muted-foreground">Safe camera restart procedure</p>
          </div>

          {/* Safety Note */}
          <div className="bg-eddie-coral/10 border border-eddie-coral/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-eddie-coral flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm text-eddie-coral mb-1">Important Safety Note</h3>
                <p className="text-sm text-muted-foreground">
                  During the restart process, the camera will not be monitoring your pool for 1-2 minutes. Ensure
                  someone is directly supervising the pool area or that no one has access to the pool during this time.
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-card rounded-xl border border-border/50 p-4 space-y-4">
            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">When to Restart</h2>
              <p className="text-sm text-muted-foreground">
                Restarting your camera can resolve issues like connectivity problems, frozen video feeds, or software
                glitches. It's a safe first troubleshooting step for most camera issues.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Restart Procedure</h2>
              <p className="text-sm text-muted-foreground mb-2">
                Follow these steps to safely restart your Eddie camera:
              </p>
              <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside ml-2">
                <li>Ensure the pool area is supervised or secured</li>
                <li>Locate the camera's power adapter where it plugs into the outlet</li>
                <li>Unplug the power adapter from the electrical outlet</li>
                <li>Wait for 10 full seconds (this allows the camera to fully power down)</li>
                <li>Plug the power adapter back into the outlet</li>
                <li>Wait 60-90 seconds for the camera to complete its boot sequence</li>
                <li>Check the Eddie app to confirm the camera is back online</li>
              </ol>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">What to Expect</h2>
              <p className="text-sm text-muted-foreground">
                During startup, you'll see the camera's LED indicator light cycle through different colors or patterns.
                This is normal. The camera will automatically reconnect to your network and resume monitoring once the
                boot process is complete.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Troubleshooting Failed Restarts</h2>
              <p className="text-sm text-muted-foreground">
                If your camera doesn't come back online after restarting, verify that the power outlet is working by
                testing it with another device. Also ensure your network connection is stable and that other devices can
                connect to your Wi-Fi.
              </p>
            </section>
          </div>

          {/* Contact Card */}
          <div className="bg-muted/50 rounded-xl p-4">
            <h3 className="font-heading text-sm text-eddie-graphite mb-2">Need More Help?</h3>
            <p className="text-sm text-muted-foreground">
              Contact our support team at <span className="text-eddie-ocean font-medium">support@eddieai.com</span>
            </p>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
