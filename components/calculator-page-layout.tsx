import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calculator } from "lucide-react"
import { BreadcrumbNav } from "@/components/seo/breadcrumb-nav"
import { JsonLd } from "@/components/seo/json-ld"
import { faqSchema, softwareApplicationSchema } from "@/lib/seo/schema"
import type { BreadcrumbItem } from "@/lib/seo/schema"
import type { FAQItem } from "@/lib/seo/schema"

export interface RelatedCalculator {
  name: string
  href: string
  description: string
}

export interface CalculatorPageLayoutProps {
  /** The calculator name — used as the visible H1 */
  heading: string
  /** One-sentence intro displayed directly under the H1 */
  intro: string
  /** Category label shown as a badge */
  category: string
  /** Breadcrumb trail — exclude Home, it is added automatically */
  breadcrumbs: BreadcrumbItem[]
  /** The interactive calculator component */
  children: React.ReactNode
  /** Short intro paragraph(s) rendered above the calculator tool */
  aboutCopy: React.ReactNode
  /** "How to use this calculator" ordered steps */
  howToSteps: string[]
  /** "When to use it" or project examples list */
  useCases: string[]
  /** Tips or common mistakes list */
  tips: string[]
  /** FAQ items — also used for FAQPage schema */
  faqs: FAQItem[]
  /** Related calculators shown at the bottom */
  relatedCalculators: RelatedCalculator[]
  /** Plain-English formula/methodology explanation */
  methodology: React.ReactNode
  /** URL path for this page (e.g. "/calculators/construction-and-building/concrete-slab-calculator") */
  canonicalPath: string
  /** Short description for schema */
  schemaDescription: string
  /** Category name for schema genre */
  schemaCategory: string
}

export function CalculatorPageLayout({
  heading,
  intro,
  category,
  breadcrumbs,
  children,
  aboutCopy,
  howToSteps,
  useCases,
  tips,
  faqs,
  relatedCalculators,
  methodology,
  canonicalPath,
  schemaDescription,
  schemaCategory,
}: CalculatorPageLayoutProps) {
  const schemas = [
    faqSchema(faqs),
    softwareApplicationSchema({
      name: heading,
      description: schemaDescription,
      url: canonicalPath,
      category: schemaCategory,
    }),
  ]

  return (
    <>
      <JsonLd data={schemas} />

      <div className="container py-8 md:py-12 max-w-5xl space-y-12">
        {/* Breadcrumb */}
        <BreadcrumbNav items={breadcrumbs} />

        {/* Page Header */}
        <header className="space-y-3">
          <Badge
            variant="outline"
            className="border-primary-orange/50 text-primary-orange bg-primary-orange/10 text-xs"
          >
            {category}
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-grey tracking-tight text-balance">
            {heading}
          </h1>
          <p className="text-lg text-medium-grey leading-relaxed max-w-3xl">{intro}</p>
        </header>

        {/* Intro Copy (above the tool) */}
        <section aria-label="About this calculator" className="prose prose-sm max-w-3xl text-medium-grey">
          {aboutCopy}
        </section>

        {/* The Calculator Tool */}
        <section aria-label={`${heading} tool`}>{children}</section>

        {/* How to Use */}
        <section aria-labelledby="how-to-heading" className="space-y-4">
          <h2 id="how-to-heading" className="text-2xl font-bold text-dark-grey">
            How to use this calculator
          </h2>
          <ol className="space-y-3 list-none">
            {howToSteps.map((step, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary-orange/10 text-primary-orange text-sm font-bold flex items-center justify-center mt-0.5">
                  {i + 1}
                </span>
                <p className="text-medium-grey leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Methodology / Formula */}
        <section aria-labelledby="methodology-heading" className="space-y-4 bg-light-grey/40 rounded-lg p-6">
          <h2 id="methodology-heading" className="text-2xl font-bold text-dark-grey">
            How the calculation works
          </h2>
          <div className="text-medium-grey leading-relaxed space-y-3">{methodology}</div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          {/* When to Use It */}
          <section aria-labelledby="use-cases-heading" className="space-y-4">
            <h2 id="use-cases-heading" className="text-2xl font-bold text-dark-grey">
              When to use this calculator
            </h2>
            <ul className="space-y-2">
              {useCases.map((uc, i) => (
                <li key={i} className="flex gap-2 items-start text-medium-grey">
                  <span className="text-primary-orange font-bold flex-shrink-0 mt-0.5">&bull;</span>
                  <span>{uc}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tips */}
          <section aria-labelledby="tips-heading" className="space-y-4">
            <h2 id="tips-heading" className="text-2xl font-bold text-dark-grey">
              Tips and common mistakes
            </h2>
            <ul className="space-y-2">
              {tips.map((tip, i) => (
                <li key={i} className="flex gap-2 items-start text-medium-grey">
                  <span className="text-primary-orange font-bold flex-shrink-0 mt-0.5">&bull;</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="space-y-6">
          <h2 id="faq-heading" className="text-2xl font-bold text-dark-grey">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group border border-light-grey rounded-lg bg-brand-white overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-semibold text-dark-grey text-base select-none">
                  {faq.question}
                  <ArrowRight className="h-4 w-4 text-primary-orange transition-transform group-open:rotate-90 flex-shrink-0 ml-3" />
                </summary>
                <div className="px-5 pb-4 text-medium-grey leading-relaxed text-sm">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Calculators */}
        {relatedCalculators.length > 0 && (
          <section aria-labelledby="related-heading" className="space-y-6">
            <h2 id="related-heading" className="text-2xl font-bold text-dark-grey">
              Related calculators
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {relatedCalculators.map((calc) => (
                <Link
                  key={calc.href}
                  href={calc.href}
                  className="block group"
                >
                  <Card className="h-full border-light-grey/80 hover:border-primary-orange/40 hover:shadow-md transition-all">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base font-semibold text-dark-grey group-hover:text-primary-orange transition-colors flex items-center gap-2">
                        <Calculator className="h-4 w-4 text-primary-orange flex-shrink-0" />
                        {calc.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-medium-grey">{calc.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
