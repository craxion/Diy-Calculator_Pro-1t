import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calculator, ArrowRight } from "lucide-react"
import { calculatorCategories, createUrlSlug } from "@/lib/utils/url-slug"
import { buildMetadata } from "@/lib/seo/metadata"
import { BreadcrumbNav } from "@/components/seo/breadcrumb-nav"

export const metadata: Metadata = buildMetadata({
  title: "All Free Project Calculators — Construction, Landscaping, Carpentry & More",
  description:
    "Browse 20+ free online calculators for concrete, excavation, wall framing, paint, soil and mulch, lumber, ohm's law, and more. Organized by trade category.",
  canonical: "/calculators",
})

// Calculator-specific descriptions for each tool
const calcDescriptions: Record<string, string> = {
  "Concrete Slab Calculator":
    "Calculate cubic yards, 60lb/80lb bag counts, and ready-mix cost for any concrete slab.",
  "Excavation Volume and Cost Calculator":
    "Estimate excavation volume, soil weight, truck loads, and total project cost for rectangular, trench, or circular digs.",
  "Wall Framing Calculator":
    "Count studs, plates, and headers for any wall dimension with selectable on-center stud spacing.",
  "Fraction Calculator":
    "Add, subtract, multiply, and divide fractions with automatic simplification.",
  "Lumber Cut Optimizer":
    "Minimize waste by finding the most efficient cut plan from standard lumber lengths.",
  "Soil and Mulch Calculator":
    "Find the volume of topsoil, mulch, or gravel needed to fill a garden bed or landscaped area.",
  "Water Flow (GPM) Calculator":
    "Calculate gallons per minute flow rate from pipe size, pressure, and pipe length.",
  "Paint Project Calculator":
    "Estimate paint gallons for walls, ceilings, and exterior surfaces based on square footage and coats.",
  "Deck Stain & Sealer Calculator":
    "Calculate the gallons of deck stain or sealer needed for any deck surface area.",
  "Ohms Law Calculator":
    "Solve for voltage, current, resistance, or power using Ohm's Law and Joule's Law.",
  "Advanced Triangle Calculator":
    "Solve any triangle — sides and angles — using the law of sines, cosines, and the Pythagorean theorem.",
  "Chemical and Liquid Dilution Calculator":
    "Calculate concentrate-to-water ratios for any dilution target and batch size.",
  "Resin and Epoxy Calculator":
    "Estimate resin and hardener quantities for casting, coating, and countertop projects.",
}

export default function CalculatorsPage() {
  return (
    <div className="container py-8 md:py-12 space-y-12 max-w-6xl">
      <BreadcrumbNav items={[{ name: "All Calculators", href: "/calculators" }]} />

      {/* Page header */}
      <header className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-dark-grey tracking-tight">
          All Free Project Calculators
        </h1>
        <p className="text-lg text-medium-grey leading-relaxed">
          Every calculator on this site is free, works in your browser, and uses industry-standard formulas. Browse
          by category below or jump straight to the tool you need. New calculators are added regularly.
        </p>
      </header>

      {/* Category sections */}
      <div className="space-y-14">
        {Object.entries(calculatorCategories).map(([category, calculators]) => {
          const implemented = calculators.filter((c) => c.implemented)
          const upcoming = calculators.filter((c) => !c.implemented)
          const categorySlug = createUrlSlug(category)

          return (
            <section key={category} aria-labelledby={`cat-${categorySlug}`} className="space-y-5">
              {/* Category heading — links to hub page */}
              <div className="flex items-center justify-between gap-4 border-b border-light-grey pb-3">
                <Link href={`/calculators/${categorySlug}`} className="group">
                  <h2
                    id={`cat-${categorySlug}`}
                    className="text-2xl font-bold text-dark-grey group-hover:text-primary-orange transition-colors"
                  >
                    {category}
                  </h2>
                  <p className="text-sm text-medium-grey mt-0.5">
                    {implemented.length} calculator{implemented.length !== 1 ? "s" : ""} available
                    {upcoming.length > 0 ? ` · ${upcoming.length} coming soon` : ""}
                  </p>
                </Link>
                <Link
                  href={`/calculators/${categorySlug}`}
                  className="hidden sm:flex items-center gap-1 text-sm text-primary-orange hover:underline flex-shrink-0"
                >
                  View category <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Implemented tools */}
              {implemented.length > 0 && (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {implemented.map((calc) => {
                    const calcSlug = createUrlSlug(calc.name)
                    const description =
                      calcDescriptions[calc.name] ??
                      `Calculate materials and costs for ${calc.name.toLowerCase().replace(" calculator", "")} projects.`

                    return (
                      <Link
                        key={calc.name}
                        href={`/calculators/${categorySlug}/${calcSlug}`}
                        className="block group"
                      >
                        <Card className="h-full border-light-grey/80 hover:border-primary-orange/40 hover:shadow-md transition-all">
                          <CardHeader className="pb-2">
                            <CardTitle className="text-base font-semibold text-dark-grey group-hover:text-primary-orange transition-colors flex items-start gap-2">
                              <Calculator className="h-4 w-4 text-primary-orange flex-shrink-0 mt-0.5" />
                              {calc.name}
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="flex flex-col gap-3">
                            <p className="text-sm text-medium-grey leading-relaxed">{description}</p>
                            <span className="text-xs font-medium text-primary-orange group-hover:underline flex items-center gap-1">
                              Open calculator <ArrowRight className="h-3 w-3" />
                            </span>
                          </CardContent>
                        </Card>
                      </Link>
                    )
                  })}
                </div>
              )}

              {/* Upcoming tools */}
              {upcoming.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {upcoming.map((calc) => (
                    <Badge
                      key={calc.name}
                      variant="outline"
                      className="text-xs text-medium-grey/70 border-light-grey/60"
                    >
                      {calc.name} — coming soon
                    </Badge>
                  ))}
                </div>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
