import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calculator,
  Hammer,
  HomeIcon,
  Paintbrush,
  Ruler,
  Wrench,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Zap,
  Palette,
  Layers,
} from "lucide-react"
import { calculatorCategories, createUrlSlug } from "@/lib/utils/url-slug"
import { AnimatedOnScroll } from "@/components/animated-on-scroll"
import { buildMetadata } from "@/lib/seo/metadata"
import { JsonLd } from "@/components/seo/json-ld"
import { softwareApplicationSchema } from "@/lib/seo/schema"

export const metadata: Metadata = buildMetadata({
  title: "Free DIY Project Calculators for Construction, Landscaping & Carpentry",
  description:
    "Free online calculators for concrete slabs, excavation volume, wall framing, paint coverage, soil and mulch, lumber, and more. Get accurate material estimates and cost projections for any DIY or professional project.",
  canonical: "/",
})

const categoryIcons: Record<string, React.ElementType> = {
  "Construction and Building": Hammer,
  "Carpentry and Woodworking": Wrench,
  "Landscaping and Outdoor": HomeIcon,
  "Painting and Finishing": Paintbrush,
  "Electrical and Plumbing": Zap,
  "Conversions and Math": Ruler,
  "Household Solutions and Mixing": Layers,
  "Home and Craft Projects": Palette,
}

// Short, keyword-supporting descriptions for each category
const categoryDescriptions: Record<string, string> = {
  "Construction and Building":
    "Concrete volume, excavation, wall framing, footings, and structural material estimates.",
  "Carpentry and Woodworking":
    "Lumber cut optimization, board foot calculations, and wood material planning.",
  "Landscaping and Outdoor":
    "Soil, mulch, gravel quantities, water flow rates, and outdoor project estimates.",
  "Painting and Finishing":
    "Paint coverage, deck stain quantities, and surface finishing material needs.",
  "Electrical and Plumbing":
    "Ohm's law, wire sizing, pipe volume, and basic electrical calculations.",
  "Conversions and Math":
    "Triangle geometry, fraction arithmetic, unit conversions, and measurement tools.",
  "Household Solutions and Mixing":
    "Chemical dilution ratios, cleaning solution mixing, and liquid concentration calculators.",
  "Home and Craft Projects":
    "Resin and epoxy volume, craft material estimates, and hobby project calculations.",
}

// Featured calculators with specific, descriptive anchor text
const featuredItems = [
  {
    name: "Concrete Slab Calculator",
    category: "Construction and Building",
    description:
      "Calculate cubic yards, bag counts, and ready-mix cost for any rectangular, round, or custom concrete slab.",
    anchor: "Calculate concrete slab volume and cost",
  },
  {
    name: "Excavation Volume and Cost Calculator",
    category: "Construction and Building",
    description:
      "Estimate excavation volume, soil weight, truck loads, labor, and equipment cost for rectangular, circular, and trench digs.",
    anchor: "Estimate excavation volume and disposal cost",
  },
  {
    name: "Wall Framing Calculator",
    category: "Construction and Building",
    description:
      "Count studs, top plates, bottom plates, and headers for any wall length and height with adjustable on-center spacing.",
    anchor: "Calculate wall framing lumber and stud count",
  },
  {
    name: "Paint Project Calculator",
    category: "Painting and Finishing",
    description:
      "Estimate gallons of paint needed for rooms, walls, ceilings, and exteriors with adjustable coats and waste factor.",
    anchor: "Estimate paint gallons for your project",
  },
  {
    name: "Soil and Mulch Calculator",
    category: "Landscaping and Outdoor",
    description:
      "Calculate cubic yards or bags of topsoil, mulch, or gravel needed to fill garden beds and landscaped areas.",
    anchor: "Calculate soil, mulch, or gravel volume",
  },
  {
    name: "Lumber Cut Optimizer",
    category: "Carpentry and Woodworking",
    description:
      "Minimize waste and cost by finding the optimal cut list from standard lumber lengths for any woodworking project.",
    anchor: "Optimize your lumber cut list",
  },
]

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={featuredItems.map((item) =>
          softwareApplicationSchema({
            name: item.name,
            description: item.description,
            url: `/calculators/${createUrlSlug(item.category)}/${createUrlSlug(item.name)}`,
            category: item.category,
          }),
        )}
      />

      <div className="space-y-16 md:space-y-24">
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <AnimatedOnScroll animationType="fade-in">
          <section className="py-16 md:py-24 bg-gradient-to-br from-light-grey via-brand-white to-secondary-orange/10">
            <div className="container text-center space-y-6 md:space-y-8">
              <Badge
                variant="outline"
                className="border-primary-orange/50 text-primary-orange bg-primary-orange/10 py-1 px-3 text-sm"
              >
                20+ Free Calculators
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-dark-grey text-balance">
                Free DIY Project Calculators for{" "}
                <span className="text-primary-orange">Construction &amp; Home Improvement</span>
              </h1>

              <p className="text-lg md:text-xl text-medium-grey max-w-3xl mx-auto leading-relaxed">
                Get accurate material estimates and cost projections before you buy or break ground. Our calculators
                cover concrete slabs, excavation, wall framing, paint, soil, lumber, and more — built on
                industry-standard formulas and designed for both DIYers and working contractors.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Button size="lg" asChild className="px-8">
                  <Link href="/calculators">
                    Browse all free calculators
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="px-8">
                  <Link href="/calculators/construction-and-building">
                    Construction calculators
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </AnimatedOnScroll>

        {/* ── SEO intro copy ─────────────────────────────────────────────── */}
        <section className="container">
          <AnimatedOnScroll animationType="slide-up-fade">
            <div className="max-w-3xl mx-auto space-y-4 text-medium-grey leading-relaxed">
              <h2 className="text-2xl font-bold text-dark-grey">
                Why accurate material estimates matter before you start
              </h2>
              <p>
                Ordering too little concrete means a second delivery charge and a curing delay. Ordering too much
                means wasted material sitting in your driveway. The same problem applies to paint, soil, mulch,
                framing lumber, and virtually every other building material. Small estimation errors compound quickly
                on larger projects.
              </p>
              <p>
                DIYCalculatorPro exists to remove that guesswork. Each calculator uses the same formulas professional
                estimators use — with an added waste factor you can dial up or down based on your experience level
                and project complexity. Enter your dimensions, get your numbers, buy what you need.
              </p>
            </div>
          </AnimatedOnScroll>
        </section>

        {/* ── Categories ─────────────────────────────────────────────────── */}
        <section className="container space-y-10">
          <AnimatedOnScroll animationType="slide-up-fade">
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">Calculator Categories</h2>
              <p className="text-md md:text-lg text-medium-grey max-w-2xl mx-auto">
                Every tool is free, works in your browser, and requires no account.
              </p>
            </div>
          </AnimatedOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Object.entries(calculatorCategories).map(([category, calculators]) => {
              const implemented = calculators.filter((c) => c.implemented)
              const Icon = categoryIcons[category] ?? Calculator
              const slug = createUrlSlug(category)

              return (
                <AnimatedOnScroll animationType="slide-up-fade" key={category} className="h-full">
                  <Link
                    href={`/calculators/${slug}`}
                    aria-label={`${category} calculators — ${implemented.length} tools`}
                    className="block h-full"
                  >
                    <Card className="bg-brand-white hover:shadow-xl hover:border-primary-orange/40 transition-all duration-300 border-light-grey/80 group h-full flex flex-col cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3 mb-1">
                          <div className="p-2.5 bg-primary-orange/10 rounded-lg group-hover:bg-primary-orange/20 transition-colors">
                            <Icon className="h-5 w-5 text-primary-orange" />
                          </div>
                          <CardTitle className="text-lg text-dark-grey group-hover:text-primary-orange transition-colors leading-tight">
                            {category}
                          </CardTitle>
                        </div>
                        <CardDescription className="text-sm text-medium-grey">
                          {categoryDescriptions[category] ?? `${implemented.length} calculators available`}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col justify-between">
                        {implemented.length > 0 && (
                          <ul className="space-y-1 text-sm mb-4">
                            {implemented.slice(0, 3).map((calc) => (
                              <li key={calc.name} className="flex items-center gap-2">
                                <CheckCircle className="h-3.5 w-3.5 text-primary-orange/70 flex-shrink-0" />
                                <span className="text-medium-grey">{calc.name}</span>
                              </li>
                            ))}
                            {implemented.length > 3 && (
                              <li className="text-xs text-medium-grey/60 pl-5">
                                +{implemented.length - 3} more tools
                              </li>
                            )}
                          </ul>
                        )}
                        <span className="text-sm font-medium text-primary-orange group-hover:underline">
                          View {category.split(" ")[0].toLowerCase()} calculators &rarr;
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedOnScroll>
              )
            })}
          </div>
        </section>

        {/* ── Popular Calculators ────────────────────────────────────────── */}
        <section className="py-12 md:py-16 bg-light-grey/50">
          <div className="container space-y-10">
            <AnimatedOnScroll animationType="slide-up-fade">
              <div className="text-center space-y-3">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">Most-Used Calculators</h2>
                <p className="text-md md:text-lg text-medium-grey max-w-2xl mx-auto">
                  Start with these tools if you have a concrete, framing, excavation, or painting project coming up.
                </p>
              </div>
            </AnimatedOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <AnimatedOnScroll animationType="slide-up-fade" key={item.name} className="h-full">
                  <Card className="bg-brand-white hover:shadow-xl transition-all duration-300 border-light-grey/80 group h-full flex flex-col">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-dark-grey group-hover:text-primary-orange transition-colors leading-snug">
                        {item.name}
                      </CardTitle>
                      <CardDescription className="text-xs text-medium-grey uppercase tracking-wider">
                        {item.category}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-between gap-4">
                      <p className="text-sm text-medium-grey">{item.description}</p>
                      <Button asChild variant="outline" className="w-full group/btn">
                        <Link
                          href={`/calculators/${createUrlSlug(item.category)}/${createUrlSlug(item.name)}`}
                        >
                          {item.anchor}
                          <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </AnimatedOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why choose us ──────────────────────────────────────────────── */}
        <section className="container space-y-10 pb-8">
          <AnimatedOnScroll animationType="slide-up-fade">
            <div className="text-center space-y-3">
              <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">
                Built for accuracy, not guesswork
              </h2>
              <p className="text-md md:text-lg text-medium-grey max-w-2xl mx-auto">
                Every calculator on this site is free to use, works without an account, and is built on
                documented formulas — not rough approximations.
              </p>
            </div>
          </AnimatedOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: "Industry-standard formulas",
                description:
                  "We use the same calculation methods cited in construction estimating guides and trade textbooks — not simplified rules of thumb.",
              },
              {
                icon: TrendingUp,
                title: "Adjustable waste factors",
                description:
                  "Every calculator lets you dial the waste percentage up or down based on your actual job conditions, not a fixed default.",
              },
              {
                icon: Calculator,
                title: "No account required",
                description:
                  "All tools run entirely in your browser. Enter your numbers, get your answer. No signup, no paywall, no ads between results.",
              },
            ].map((feature, i) => (
              <AnimatedOnScroll
                animationType="slide-up-fade"
                key={feature.title}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-center p-6 bg-brand-white rounded-lg shadow-md hover:shadow-xl transition-shadow border border-light-grey/80">
                  <div className="p-4 bg-primary-orange/10 rounded-full w-16 h-16 mx-auto flex items-center justify-center mb-4">
                    <feature.icon className="h-7 w-7 text-primary-orange" />
                  </div>
                  <h3 className="text-xl font-semibold text-dark-grey mb-2">{feature.title}</h3>
                  <p className="text-medium-grey text-sm leading-relaxed">{feature.description}</p>
                </div>
              </AnimatedOnScroll>
            ))}
          </div>

          {/* Supporting SEO copy */}
          <AnimatedOnScroll animationType="slide-up-fade">
            <div className="max-w-3xl mx-auto space-y-4 text-medium-grey leading-relaxed border-t border-light-grey pt-8">
              <h2 className="text-2xl font-bold text-dark-grey">
                Calculators for contractors, homeowners, and hobbyists
              </h2>
              <p>
                Whether you are a licensed contractor pulling a permit on a foundation pour, a homeowner planning a
                backyard patio, or a hobbyist woodworker trying to squeeze two project panels from a single 4x8 sheet,
                the same principle applies: knowing your numbers before you buy saves money and time.
              </p>
              <p>
                Our construction calculators handle concrete slabs, footings, and excavation. The carpentry tools
                cover board feet, lumber optimization, and wall framing stud counts. Landscaping tools estimate
                topsoil, mulch, gravel, and water flow rates. Painting tools calculate coverage for walls, ceilings,
                and deck surfaces. Every result includes the units professionals actually order in — cubic yards,
                linear feet, gallons — so you can hand the number directly to a supplier.
              </p>
              <p>
                <Link
                  href="/calculators"
                  className="text-primary-orange font-medium hover:underline"
                >
                  Browse the full list of free project calculators &rarr;
                </Link>
              </p>
            </div>
          </AnimatedOnScroll>
        </section>
      </div>
    </>
  )
}
