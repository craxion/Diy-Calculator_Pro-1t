import type React from "react"
import type { Metadata } from "next"
import { Mona_Sans as FontSans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"
import { PageTransition } from "@/components/page-transition"
import Script from "next/script"
import { JsonLd } from "@/components/seo/json-ld"
import { websiteSchema, organizationSchema } from "@/lib/seo/schema"

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://diycalculatorpro.com"),
  title: {
    default: "DIYCalculatorPro — Free Project Calculators for Construction, Landscaping & More",
    template: "%s | DIYCalculatorPro",
  },
  description:
    "Free online calculators for concrete, excavation, wall framing, paint, soil, lumber, and 20+ other DIY and construction projects. Get accurate material estimates instantly.",
  keywords: [
    "DIY calculator",
    "construction calculator",
    "concrete calculator",
    "material estimator",
    "project planning calculator",
    "landscaping calculator",
    "carpentry calculator",
  ],
  authors: [{ name: "DIYCalculatorPro", url: "https://diycalculatorpro.com" }],
  creator: "DIYCalculatorPro",
  publisher: "DIYCalculatorPro",
  alternates: { canonical: "https://diycalculatorpro.com" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://diycalculatorpro.com",
    siteName: "DIYCalculatorPro",
    title: "DIYCalculatorPro — Free Project Calculators for Construction, Landscaping & More",
    description:
      "Free online calculators for concrete, excavation, wall framing, paint, soil, lumber, and 20+ other DIY and construction projects.",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "DIYCalculatorPro — Free Project Calculators",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DIYCalculatorPro — Free Project Calculators",
    description:
      "Free online calculators for concrete, excavation, wall framing, paint, soil, lumber, and 20+ other DIY projects.",
    images: ["/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  generator: "v0.dev",
  other: {
    monetag: "5124e6ebf4a1051867a7c073c15c5657",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1035186774095395"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable,
        )}
      >
        <JsonLd data={[websiteSchema(), organizationSchema()]} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <div className="min-h-screen flex flex-col bg-brand-white">
            {" "}
            {/* Main site background */}
            <Header />
            <PageTransition>
              {" "}
              {/* Wrap children with PageTransition */}
              <main className="flex-1 py-8">
                {" "}
                {/* Add some padding to main content area */}
                {children}
              </main>
            </PageTransition>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
