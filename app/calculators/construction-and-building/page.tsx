import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Hammer, Calculator, ArrowRight } from "lucide-react"
import { calculatorCategories, createUrlSlug, getImplementedCalculators } from "@/lib/utils/url-slug"
import { buildMetadata } from "@/lib/seo/metadata"
import { BreadcrumbNav } from "@/components/seo/breadcrumb-nav"

export const metadata: Metadata = buildMetadata({
  title: "Construction and Building Calculators — Concrete, Excavation, Wall Framing",
  description:
    "Free construction calculators for concrete slab volume, excavation volume and cost, wall framing stud counts, and more. Built on industry-standard formulas for contractors and DIYers.",
  canonical: "/calculators/construction-and-building",
})

const CATEGORY = "Construction and Building"
const CATEGORY_SLUG = "construction-and-building"

// Per-calculator descriptions and feature tags
const calcMeta: Record<string, { description: string; features: string[]; anchor: string }> = {
  "Concrete Slab Calculator": {
    description:
      "Enter length, width, and thickness to get cubic yards, cubic feet, 60lb/80lb bag counts, and optional ready-mix cost. Supports feet, inches, meters, and cm inputs with adjustable waste factor.",
    features: ["Cubic yards & feet", "Bag counts", "Cost estimate", "Waste factor"],
    anchor: "Calculate concrete slab volume and cost",
  },
  "Excavation Volume and Cost Calculator": {
    description:
      "Estimates volume for rectangular, circular, and trench excavations. Accounts for soil swell, density, truck load counts, disposal cost, labor, and equipment rates.",
    features: ["3 excavation types", "Soil swell & density", "Truck loads", "Full cost breakdown"],
    anchor: "Estimate excavation volume and project cost",
  },
  "Wall Framing Calculator": {
    description:
      "Calculates studs, double top plates, single bottom plate, and headers for any wall length and height. Supports 12\", 16\", and 24\" on-center spacing.",
    features: ["Stud count", "Plate lengths", "Header sizing", "On-center options"],
    anchor: "Calculate wall framing stud and plate counts",
  },
  "Fraction Calculator": {
    description:
      "Add, subtract, multiply, or divide two fractions with step-by-step results and automatic simplification. Useful for reading construction drawings and material takeoffs.",
    features: ["All 4 operations", "Auto-simplify", "Mixed numbers", "Step-by-step"],
    anchor: "Calculate fractions for construction measurements",
  },
}

export default function ConstructionCalculatorsPage() {
  const implemented = getImplementedCalculators(CATEGORY)
  const upcoming = calculatorCategories[CATEGORY].filter((c) => !c.implemented)

  return (
    <div className="container py-8 md:py-12 space-y-12 max-w-5xl">
      <BreadcrumbNav
        items={[
          { name: "All Calculators", href: "/calculators" },
          { name: "Construction and Building", href: "/calculators/construction-and-building" },
        ]}
      />

      {/* Page header */}
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary-orange/10 rounded-lg">
            <Hammer className="h-6 w-6 text-primary-orange" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark-grey tracking-tight">
            Construction and Building Calculators
          </h1>
        </div>
        <p className="text-lg text-medium-grey leading-relaxed max-w-3xl">
          Free calculators for concrete volume, excavation, wall framing, and other structural material estimates.
          Each tool uses standard construction formulas and lets you adjust for waste, unit type, and regional cost
          inputs so you can order confidently before a job starts.
        </p>
      </header>

      {/* SEO supporting copy */}
      <section aria-label="About construction calculators" className="space-y-3 max-w-3xl text-medium-grey leading-relaxed">
        <p>
          Accurate takeoffs are the foundation of every successful build. Whether you are planning a poured concrete
          driveway, digging footings for a deck, or framing a partition wall, getting your quantities right before
          ordering material prevents costly delays and over-ordering. These calculators handle the arithmetic so you
          can focus on the work.
        </p>
        <p>
          All calculators below are free to use with no account required. Results are returned instantly in the units
          you select — cubic yards for concrete and excavation, linear feet for framing lumber, or metric equivalents
          where applicable.
        </p>
      </section>

      {/* Available calculators */}
      <section aria-labelledby="available-heading" className="space-y-5">
        <h2 id="available-heading" className="text-2xl font-bold text-dark-grey">
          Available construction calculators
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {implemented.map((calc) => {
            const meta = calcMeta[calc.name]
            const href = `/calculators/${CATEGORY_SLUG}/${createUrlSlug(calc.name)}`

            return (
              <Card
                key={calc.name}
                className="border-light-grey/80 hover:border-primary-orange/40 hover:shadow-lg transition-all group flex flex-col"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="h-4 w-4 text-primary-orange flex-shrink-0" />
                    <CardTitle className="text-xl text-dark-grey group-hover:text-primary-orange transition-colors">
                      {calc.name}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-sm text-medium-grey leading-relaxed">
                    {meta?.description ?? `Material and cost estimator for ${calc.name.toLowerCase().replace(" calculator", "")} projects.`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-between gap-4">
                  {meta?.features && (
                    <div className="flex flex-wrap gap-1.5">
                      {meta.features.map((f) => (
                        <Badge
                          key={f}
                          variant="outline"
                          className="text-xs border-light-grey text-medium-grey"
                        >
                          {f}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary-orange hover:underline"
                  >
                    {meta?.anchor ?? `Open ${calc.name}`}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Tips */}
      <section
        aria-labelledby="tips-heading"
        className="bg-light-grey/40 rounded-lg p-6 space-y-4 max-w-3xl"
      >
        <h2 id="tips-heading" className="text-xl font-bold text-dark-grey">
          Tips for accurate construction estimates
        </h2>
        <ul className="space-y-2 text-medium-grey text-sm">
          {[
            "Always measure twice on site — even small errors in length or depth compound quickly on larger pours.",
            "Add a waste factor of 10% for straightforward rectangular pours; use 15–20% for irregular shapes or complex forms.",
            "Verify your local concrete supplier's bag yield — manufacturer yield data can vary by brand and mix.",
            "For excavation, ask your soil lab or use local soil data to confirm density before estimating truck loads.",
            "Check local building codes for minimum slab thickness, rebar requirements, and frost-depth footing specs.",
            "Request material delivery quotes before finalizing your budget — per-yard ready-mix prices vary significantly by region.",
          ].map((tip, i) => (
            <li key={i} className="flex gap-2 items-start">
              <span className="text-primary-orange font-bold flex-shrink-0">&bull;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Coming soon */}
      {upcoming.length > 0 && (
        <section aria-labelledby="upcoming-heading" className="space-y-4">
          <h2 id="upcoming-heading" className="text-lg font-bold text-dark-grey">
            Coming soon
          </h2>
          <div className="flex flex-wrap gap-2">
            {upcoming.map((calc) => (
              <Badge
                key={calc.name}
                variant="outline"
                className="text-xs text-medium-grey/70 border-light-grey/60"
              >
                {calc.name}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
