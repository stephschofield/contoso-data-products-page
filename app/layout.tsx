import type React from "react"
import { Suspense } from "react"
import { CatalogNavigation } from "@/hooks/use-catalog-params"
import type { Metadata } from "next"
import { SessionProvider } from "@/components/session-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { authOptions } from "@/lib/auth-options"
import "./globals.css"

const siteUrl = process.env.NEXTAUTH_URL || "https://contoso-data-products.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Explore University Data Products - University of Contoso",
  description:
    "Discover and access comprehensive university datasets, interactive dashboards, and analytics tools for research, teaching, and administrative decision-making.",
  generator: "v0.dev",
  keywords: ["university data", "analytics", "dashboards", "datasets", "research", "education"],
  authors: [{ name: "University of Contoso" }],
  openGraph: {
    title: "Explore University Data Products - University of Contoso",
    description:
      "Discover and access comprehensive university datasets, interactive dashboards, and analytics tools for research, teaching, and administrative decision-making.",
    url: siteUrl,
    siteName: "University of Contoso Data Products",
    images: [
      {
        url: "/data-visualization-dashboard.png",
        width: 1024,
        height: 574,
        alt: "University of Contoso data visualization dashboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore University Data Products - University of Contoso",
    description: "Discover and access comprehensive university datasets, interactive dashboards, and analytics tools.",
    images: ["/data-visualization-dashboard.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}><CatalogNavigation /></Suspense>
          <SessionProvider signInAvailable={authOptions.providers.length > 0}>{children}</SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
