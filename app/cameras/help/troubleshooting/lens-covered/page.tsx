"use client"

import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { AlertTriangle, Eye } from "lucide-react"

export default function LensCoveredArticle() {
  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <Breadcrumb label="Troubleshooting" backHref="/cameras/help/troubleshooting" />

        <div className="px-4 py-4 space-y-6">
          {/* Article Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-amber-600" />
              </div>
              <h1 className="font-heading text-xl text-eddie-graphite">Lens Covered Warning</h1>
            </div>
            <p className="text-sm text-muted-foreground">How to clear lens obstructions</p>
          </div>

          {/* Safety Note */}
          <div className="bg-eddie-coral/10 border border-eddie-coral/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-eddie-coral flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm text-eddie-coral mb-1">Important Safety Note</h3>
                <p className="text-sm text-muted-foreground">
                  A covered or obstructed lens means the camera cannot monitor your pool. Always investigate lens
                  warnings immediately and do not leave pools unattended until the issue is resolved.
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-card rounded-xl border border-border/50 p-4 space-y-4">
            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">What Triggers This Warning</h2>
              <p className="text-sm text-muted-foreground">
                Eddie's AI detects when a camera lens is blocked, dirty, or significantly obstructed. This could be
                caused by dirt, water droplets, condensation, spider webs, or physical objects covering the lens.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Clean the Lens</h2>
              <p className="text-sm text-muted-foreground mb-2">To clean your camera lens:</p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside ml-2">
                <li>Use a soft, lint-free microfiber cloth</li>
                <li>Gently wipe the lens in a circular motion</li>
                <li>For stubborn spots, lightly dampen the cloth with water</li>
                <li>Avoid using harsh chemicals or abrasive materials</li>
              </ol>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check for Physical Obstructions</h2>
              <p className="text-sm text-muted-foreground">
                Look around the camera housing for objects that may have moved in front of the lens. Common culprits
                include plants, furniture, pool toys, or decorations that have shifted position.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Remove Condensation</h2>
              <p className="text-sm text-muted-foreground">
                If condensation has formed inside the camera housing, it may need time to clear naturally. Ensure the
                camera is properly sealed and ventilated according to installation guidelines.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Prevent Future Issues</h2>
              <p className="text-sm text-muted-foreground">
                Clean camera lenses monthly as part of routine maintenance. Keep vegetation trimmed back from camera
                mounting locations and ensure cameras are mounted securely to prevent movement.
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
