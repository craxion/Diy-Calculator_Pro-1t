import type { Metadata } from "next"
import { buildCalculatorMetadata } from "@/lib/seo/metadata"
import { CalculatorPageLayout } from "@/components/calculator-page-layout"
import WallFramingCalculator from "@/components/calculators/wall-framing-calculator"

export const metadata: Metadata = buildCalculatorMetadata({
  calculatorName: "Wall Framing Calculator — Stud Count, Plates, Headers, and Lumber",
  description:
    "Calculate the number of studs, single bottom plate, double top plate, headers, and total board feet of framing lumber for any wall. Supports 12\", 16\", and 24\" on-center spacing and 2×4 or 2×6 lumber.",
  categorySlug: "construction-and-building",
  calculatorSlug: "wall-framing-calculator",
})

export default function WallFramingCalculatorPage() {
  return (
    <CalculatorPageLayout
      heading="Wall Framing Calculator"
      intro="Enter your wall length, height, and stud spacing to get a complete lumber list: stud count, bottom plate footage, double top plate footage, header sizes for openings, and total board feet. Supports 2×4 and 2×6 framing."
      category="Construction and Building"
      canonicalPath="/calculators/construction-and-building/wall-framing-calculator"
      schemaDescription="Calculate studs, plates, headers, and total lumber board feet for any framed wall. Supports 12-inch, 16-inch, and 24-inch on-center stud spacing, 2x4 and 2x6 lumber, and multiple door and window openings."
      schemaCategory="Construction and Building"
      breadcrumbs={[
        { name: "All Calculators", href: "/calculators" },
        { name: "Construction and Building", href: "/calculators/construction-and-building" },
        { name: "Wall Framing Calculator", href: "/calculators/construction-and-building/wall-framing-calculator" },
      ]}
      aboutCopy={
        <>
          <p>
            Framing lumber is purchased by the piece and priced by the linear foot or board foot. Before you order,
            you need a precise count of studs, plates, and headers — not a rough estimate. This calculator gives you
            the exact lumber list for any exterior or interior wall so you can place an accurate order at the lumber
            yard and know what to expect when your delivery arrives.
          </p>
          <p>
            The calculator accounts for the double top plate (two layers of horizontal lumber at the top), the single
            bottom plate (one layer at the floor), common studs at your chosen on-center spacing, king studs and
            trimmers flanking each door or window opening, cripple studs above and below openings, and the header
            material spanning each opening. Add as many openings as your wall requires.
          </p>
        </>
      }
      howToSteps={[
        "Enter the total wall length in feet and inches (e.g., 12 feet 6 inches for a 12.5-foot wall).",
        "Enter the wall height. Standard residential ceiling height is 8 feet, but 9-foot and 10-foot walls are common in newer construction.",
        "Select your lumber size: 2×4 is standard for most interior walls and some exteriors; 2×6 is used for exterior walls where additional insulation depth is required.",
        "Choose your stud spacing. 16\" on-center is the residential standard. 12\" OC is used for load-bearing or shear walls. 24\" OC reduces material cost on non-bearing walls where code allows.",
        "If your wall has doors or windows, add each opening by clicking \"Add Opening\" and entering the rough opening width, height, and header size.",
        "Read the results: the calculator gives you individual piece counts for each lumber component plus total board feet for cost estimating.",
      ]}
      methodology={
        <>
          <p>
            <strong>Common stud count:</strong> ⌈ Wall length (ft) ÷ Spacing (ft) ⌉ + 1. The "+1" accounts for the
            stud at each end of the wall.
          </p>
          <p>
            <strong>Plates:</strong> Bottom plate = wall length in linear feet. Double top plate = wall length × 2.
            Both are measured in linear feet and typically purchased as full lumber lengths.
          </p>
          <p>
            <strong>Openings:</strong> Each opening removes common studs from the count and adds 2 king studs, 2
            trimmer (jack) studs, and cripple studs above (and below for windows). Header size is based on opening
            width and wall type.
          </p>
          <p>
            <strong>Board feet:</strong> (Piece width in inches × Piece thickness in inches × Length in feet) ÷ 12.
            Summed across all components for a total lumber board foot count used in cost estimation.
          </p>
        </>
      }
      useCases={[
        "Framing a new partition wall in a basement or living space renovation.",
        "Building an exterior wall addition and needing a lumber list before calling the supplier.",
        "Estimating framing material for a detached garage or workshop.",
        "Checking a framer's material list before approving a contractor quote.",
        "Planning a shed build and wanting to know exact stud and plate counts.",
        "Teaching a framing course or trade apprenticeship where students need to calculate lumber from first principles.",
      ]}
      tips={[
        "Always add 10–15% to the total stud count to account for waste, splits, and crowns. Order full bundles when the quantity is close to a bundle size.",
        "Confirm your ceiling height before ordering stud lengths. Pre-cut studs (92 5/8\") are designed for 8-foot ceilings with a double top plate and single bottom plate. 9-foot ceilings need longer stock.",
        "Headers must be sized for the span AND the load. The header sizes pre-filled in this calculator are common guidelines — always confirm with your local building code or a structural engineer for load-bearing walls.",
        "For exterior walls in cold climates, 2×6 framing allows for R-19 or R-21 batt insulation vs. R-13 in a 2×4 wall. Factor this into your insulation estimate as well.",
        "Order lumber in lengths that minimize cut waste. A 12-foot wall is more efficiently served by 12-foot studs than 8-foot studs that require splicing.",
        "Check the straightness (crown) of every stud before installation. Crown-side up on horizontal members; crown out on vertical members for the straightest wall.",
      ]}
      faqs={[
        {
          question: "How many studs do I need for a 10-foot wall at 16\" on center?",
          answer:
            "The formula is ⌈ Wall length (ft) ÷ Spacing (ft) ⌉ + 1. For a 10-foot wall at 16\" (1.333 ft) spacing: ⌈ 10 ÷ 1.333 ⌉ + 1 = 8 + 1 = 9 studs. Add 10% waste = 10 studs to order. The calculator handles this automatically and accounts for any openings you add.",
        },
        {
          question: "What is the difference between a king stud, trimmer stud, and cripple stud?",
          answer:
            "A king stud runs full height from bottom plate to top plate on either side of an opening. A trimmer (or jack) stud is nailed to the king stud and supports the header from below — it is shorter than the king stud by the header depth. Cripple studs are short studs above a header or below a window sill that complete the framing between the opening and the plates.",
        },
        {
          question: "What size header do I need for a 36-inch door opening?",
          answer:
            "For a 36-inch (3-foot) rough opening in a non-load-bearing interior wall, a doubled 2×4 or 2×6 flat header is often sufficient. For a load-bearing exterior wall, a doubled 2×8 or 2×10 is typical, depending on span and load. Always verify with your local building code — header size requirements vary by jurisdiction, lumber species, and structural load.",
        },
        {
          question: "Should I use 2×4 or 2×6 studs for exterior walls?",
          answer:
            "2×6 studs are increasingly the standard for exterior walls in climate zones 4 and above (most of the US) because the extra 2 inches of depth allow for more insulation, reducing heating and cooling costs over the building's life. Many energy codes now require 2×6 exterior framing or continuous exterior insulation. Check your local energy code before deciding.",
        },
        {
          question: "What does \"16 inches on center\" mean in wall framing?",
          answer:
            "On center (OC) means the distance from the center of one stud to the center of the next. At 16\" OC, a 16-foot wall has one stud every 16 inches, measured center-to-center, resulting in 13 stud bays. This spacing coordinates with standard 4×8 and 4×12 sheet goods (plywood, drywall, OSB) whose edges land on stud centers.",
        },
        {
          question: "How do I calculate wall framing for an L-shaped room?",
          answer:
            "Break the L-shape into individual straight wall segments and calculate each one separately. Be careful at inside and outside corners — corners require extra studs (typically 3 studs in an L-configuration) for attachment of intersecting walls and backing for drywall. Add these corner studs to your total after running the calculator for each segment.",
        },
      ]}
      relatedCalculators={[
        {
          name: "Concrete Slab Calculator",
          href: "/calculators/construction-and-building/concrete-slab-calculator",
          description:
            "Calculate the concrete volume for the floor slab your framed wall sits on.",
        },
        {
          name: "Excavation Volume and Cost Calculator",
          href: "/calculators/construction-and-building/excavation-volume-and-cost-calculator",
          description:
            "Estimate earthwork volume and cost for the foundation before framing begins.",
        },
        {
          name: "Paint Project Calculator",
          href: "/calculators/painting-and-finishing/paint-project-calculator",
          description:
            "Calculate how many gallons of paint you need for the walls once framing and drywall are complete.",
        },
        {
          name: "Lumber Cut Optimizer",
          href: "/calculators/carpentry-and-woodworking/lumber-cut-optimizer",
          description:
            "Minimize offcut waste when buying lumber in standard lengths for your framing project.",
        },
      ]}
    >
      <WallFramingCalculator />
    </CalculatorPageLayout>
  )
}
