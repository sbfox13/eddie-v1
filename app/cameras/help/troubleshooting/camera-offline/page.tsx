"use client"

import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { AlertTriangle, Wifi } from "lucide-react"

export default function CameraOfflineArticle() {
  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <Breadcrumb label="Troubleshooting" backHref="/cameras/help/troubleshooting" />

        <div className="px-4 py-4 space-y-6">
          {/* Article Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-eddie-coral/10 flex items-center justify-center">
                <Wifi className="w-5 h-5 text-eddie-coral" />
              </div>
              <h1 className="font-heading text-xl text-eddie-graphite">Camera Offline</h1>
            </div>
            <p className="text-sm text-muted-foreground">Steps to reconnect an offline camera</p>
          </div>

          {/* Safety Note */}
          <div className="bg-eddie-coral/10 border border-eddie-coral/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-eddie-coral flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm text-eddie-coral mb-1">Important Safety Note</h3>
                <p className="text-sm text-muted-foreground">
                  When a camera goes offline, that area is not being monitored. Do not leave pools unattended until
                  camera connectivity is restored.
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-card rounded-xl border border-border/50 p-4 space-y-4">
            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check Camera Power</h2>
              <p className="text-sm text-muted-foreground">
                Verify that the camera has power by checking the LED status light. If the light is off, check the power
                adapter connection and ensure the outlet is functioning.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Verify Network Connection</h2>
              <p className="text-sm text-muted-foreground">
                Check that your router is working and that other devices can connect to your network. If your network is
                down, restart your router and wait 2-3 minutes for it to fully boot up.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Restart the Camera</h2>
              <p className="text-sm text-muted-foreground mb-2">
                If power and network are working, try restarting the camera:
              </p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside ml-2">
                <li>Unplug the camera power adapter</li>
                <li>Wait 10 seconds</li>
                <li>Plug the power adapter back in</li>
                <li>Wait 60-90 seconds for the camera to fully boot and reconnect</li>
              </ol>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check for Obstructions</h2>
              <p className="text-sm text-muted-foreground">
                Ensure there are no physical obstructions between the camera and your router. Walls, metal objects, and
                large appliances can interfere with wireless signals.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Still Not Working?</h2>
              <p className="text-sm text-muted-foreground">
                If your camera remains offline after trying these steps, please contact Eddie support through the
                Contact Support page. Have your camera ID ready to help us diagnose the issue.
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
