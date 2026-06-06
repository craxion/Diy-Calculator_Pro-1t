import type { Metadata } from "next"

const BASE_URL = "https://diycalculatorpro.com"
const SITE_NAME = "DIYCalculatorPro"
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-default.png`

export interface PageSEO {
  title: string
  description: string
  canonical?: string
  ogImage?: string
  noIndex?: boolean
}

/**
 * Generates full Metadata object for any page.
 * Pass canonical relative (e.g. "/calculators/concrete-slab") — absolute URL is computed automatically.
 */
export function buildMetadata({
  title,
  description,
  canonical,
  ogImage,
  noIndex,
}: PageSEO): Metadata {
  const canonicalUrl = canonical ? `${BASE_URL}${canonical}` : BASE_URL
  const image = ogImage ?? DEFAULT_OG_IMAGE
  // Use raw title — the root layout's title.template adds " | DIYCalculatorPro" automatically.
  const fullTitle = `${title} | ${SITE_NAME}`

  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  }
}

/**
 * Convenience wrapper for calculator pages.
 */
export function buildCalculatorMetadata({
  calculatorName,
  description,
  categorySlug,
  calculatorSlug,
}: {
  calculatorName: string
  description: string
  categorySlug: string
  calculatorSlug: string
}): Metadata {
  return buildMetadata({
    title: calculatorName,
    description,
    canonical: `/calculators/${categorySlug}/${calculatorSlug}`,
  })
}
