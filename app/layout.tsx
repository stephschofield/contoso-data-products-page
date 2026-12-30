import type React from "react"
import type { Metadata } from "next"
import { SessionProvider } from "@/components/session-provider"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

// Vercel may select the inactive custom domain for social preview URLs.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl =
  productionHost && productionHost !== "contoso-data-products.com"
    ? `https://${productionHost}`
    : "https://contoso-data-products.vercel.app"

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
          <SessionProvider>{children}</SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
