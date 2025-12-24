import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "700"],
})

export const metadata: Metadata = {
  title: "Eddie - AI Pool Safety",
  description: "AI-powered pool safety monitoring system",
  generator: "v0.app",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#005F99",
}

import { NotificationsProvider } from "@/contexts/notifications-context"

function NotificationsProviderWrapper({ children }: { children: React.ReactNode }) {
  return <NotificationsProvider>{children}</NotificationsProvider>
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-eddie-sand">
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>
        <NotificationsProviderWrapper>{children}</NotificationsProviderWrapper>
        <Analytics />
      </body>
    </html>
  )
}
