"use client"

import { AppShell } from "@/components/app-shell"
import { Breadcrumb } from "@/components/breadcrumb"
import { AlertTriangle, Wifi } from "lucide-react"

export default function ConnectionIssuesArticle() {
  return (
    <AppShell>
      <div className="flex flex-col h-full">
        <Breadcrumb label="Troubleshooting" backHref="/cameras/help/troubleshooting" />

        <div className="px-4 py-4 space-y-6">
          {/* Article Header */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-eddie-ocean/10 flex items-center justify-center">
                <Wifi className="w-5 h-5 text-eddie-ocean" />
              </div>
              <h1 className="font-heading text-xl text-eddie-graphite">Connection Issues</h1>
            </div>
            <p className="text-sm text-muted-foreground">Network and connectivity troubleshooting</p>
          </div>

          {/* Safety Note */}
          <div className="bg-eddie-coral/10 border border-eddie-coral/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-eddie-coral flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm text-eddie-coral mb-1">Important Safety Note</h3>
                <p className="text-sm text-muted-foreground">
                  Connection issues can interrupt monitoring and alerts. Never leave pools unattended when experiencing
                  connectivity problems.
                </p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-card rounded-xl border border-border/50 p-4 space-y-4">
            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check Your Internet Connection</h2>
              <p className="text-sm text-muted-foreground">
                First, verify that your home internet is working by testing other devices. If your internet is down,
                contact your internet service provider. Eddie cameras require a stable internet connection to send
                alerts and stream video.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Restart Your Router</h2>
              <p className="text-sm text-muted-foreground mb-2">
                Many connection issues can be resolved by restarting your router:
              </p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside ml-2">
                <li>Unplug your router's power cable</li>
                <li>Wait 30 seconds</li>
                <li>Plug the power cable back in</li>
                <li>Wait 2-3 minutes for the router to fully restart</li>
                <li>Check if your Eddie cameras reconnect</li>
              </ol>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check Signal Strength</h2>
              <p className="text-sm text-muted-foreground">
                Weak Wi-Fi signal can cause intermittent connectivity. Eddie cameras work best with a strong, consistent
                signal. Consider these improvements:
              </p>
              <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside ml-2 mt-2">
                <li>Move your router closer to the cameras</li>
                <li>Remove physical obstructions between router and cameras</li>
                <li>Install a Wi-Fi extender or mesh network system</li>
                <li>Use the 2.4GHz band for better range (if your router supports it)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Check Camera Network Settings</h2>
              <p className="text-sm text-muted-foreground">
                Verify that your camera is connected to the correct Wi-Fi network. If you recently changed your Wi-Fi
                password or network name, you may need to reconnect your cameras using the Eddie app.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-base text-eddie-graphite mb-2">Bandwidth Considerations</h2>
              <p className="text-sm text-muted-foreground">
                Eddie cameras require adequate bandwidth for video streaming. If you have multiple cameras or heavy
                internet usage in your home, consider upgrading your internet plan or prioritizing camera traffic
                through your router's Quality of Service (QoS) settings.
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
