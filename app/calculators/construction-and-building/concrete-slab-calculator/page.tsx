import type { Metadata } from "next"
import { buildCalculatorMetadata } from "@/lib/seo/metadata"
import { CalculatorPageLayout } from "@/components/calculator-page-layout"
import ConcreteSlabCalculatorClient from "@/components/calculators/concrete-slab/concrete-slab-calculator-client"

export const metadata: Metadata = buildCalculatorMetadata({
  calculatorName: "Concrete Slab Calculator — Volume, Bags, and Cost Estimator",
  description:
    "Calculate exactly how much concrete you need for any slab. Get cubic yards, 60lb and 80lb bag counts, and optional ready-mix cost estimate. Supports feet, inches, meters, and centimeters.",
  categorySlug: "construction-and-building",
  calculatorSlug: "concrete-slab-calculator",
})

export default function ConcreteSlabCalculatorPage() {
  return (
    <CalculatorPageLayout
      heading="Concrete Slab Calculator"
      intro="Enter your slab length, width, and thickness to get the concrete volume in cubic yards and feet, the number of pre-mix bags required, and an optional cost estimate based on your local ready-mix price."
      category="Construction and Building"
      canonicalPath="/calculators/construction-and-building/concrete-slab-calculator"
      schemaDescription="Calculate concrete volume in cubic yards and feet, bag counts for 60lb and 80lb bags, and total material cost for any rectangular concrete slab project."
      schemaCategory="Construction and Building"
      breadcrumbs={[
        { name: "All Calculators", href: "/calculators" },
        { name: "Construction and Building", href: "/calculators/construction-and-building" },
        { name: "Concrete Slab Calculator", href: "/calculators/construction-and-building/concrete-slab-calculator" },
      ]}
      aboutCopy={
        <>
          <p>
            Ordering too much or too little concrete is one of the most common and costly mistakes on residential and
            commercial slab projects. Ready-mix concrete is ordered in cubic yards and typically has a minimum charge,
            so an accurate estimate protects your budget whether you are pouring a small patio or a garage floor.
          </p>
          <p>
            This calculator handles the unit conversions and waste factor arithmetic automatically. You enter your
            slab dimensions in whatever unit is easiest — feet, inches, meters, or centimeters — and the calculator
            returns the volume in cubic yards (what you order from a supplier), cubic feet, and cubic meters. It also
            gives you the number of 60lb and 80lb pre-mix bags if you plan to mix on-site, and an optional total cost
            if you enter the price per cubic yard from your local supplier quote.
          </p>
        </>
      }
      howToSteps={[
        "Enter the slab length and select your unit (feet, inches, or meters). For a 10-foot slab, type 10 and select ft.",
        "Enter the slab width in the same or a different unit. The calculator converts automatically.",
        "Enter the slab thickness. Most residential slabs are 4 inches for patios and walkways, 6 inches for driveways, and 8–12 inches for structural floors. Select inches from the unit dropdown.",
        "Choose a waste factor. Use 10% for straightforward rectangular pours, 15–20% for irregular shapes or slabs with many cutouts.",
        "Optionally enter a price per cubic yard from your supplier quote to see a total material cost estimate.",
        "Read your results: cubic yards tells you what to order from a ready-mix supplier; bag counts tell you how many pre-mix bags to buy if mixing on-site.",
      ]}
      methodology={
        <>
          <p>
            The calculation starts by converting all input dimensions to feet. Then:
          </p>
          <p>
            <strong>Volume (ft³)</strong> = Length (ft) × Width (ft) × Thickness (ft)
          </p>
          <p>
            <strong>Volume (yd³)</strong> = Volume (ft³) ÷ 27
          </p>
          <p>
            The waste factor is applied to the cubic yard figure:{" "}
            <strong>Adjusted Volume</strong> = Base Volume (yd³) × (1 + waste ÷ 100)
          </p>
          <p>
            Bag counts use manufacturer yield data: a 60lb bag yields approximately 0.45 ft³ of mixed concrete; an
            80lb bag yields approximately 0.60 ft³. The formula is:
          </p>
          <p>
            <strong>Bags needed</strong> = ⌈ Volume with waste (ft³) ÷ Bag yield (ft³/bag) ⌉
          </p>
          <p>
            Results are always rounded up because you cannot buy a partial bag and should never order less than you
            need.
          </p>
        </>
      }
      useCases={[
        "Pouring a backyard patio, driveway, or walkway where you need to call in a ready-mix order.",
        "Estimating pre-mix bags for a small project like a fence post base, garden border, or equipment pad.",
        "Bidding a concrete job and need a quick material takeoff to check against your estimating software.",
        "Planning a garage floor or basement slab pour and want to confirm the cubic yard count before delivery.",
        "Comparing the cost of ready-mix vs. pre-mix bags for a small-to-mid-size slab.",
        "Teaching an apprentice or student the volume calculation and waste factor concepts.",
      ]}
      tips={[
        "Measure twice before entering dimensions. A 1-inch error in thickness on a 20×20 ft slab adds more than a quarter yard of concrete.",
        "Always include a waste factor. Even a perfectly rectangular slab loses material to form blowout, spillage, and uneven subgrade.",
        "Ask your ready-mix supplier about their minimum load — most require 1 yd³ minimum and charge a short-load fee below their threshold.",
        "For slabs over 50 yd³, ask for a slump test specification in your order — specifying slump prevents the driver from adding water at the site.",
        "Do not rely on bag-count estimates for slabs larger than about 1 cubic yard. Pre-mix bags become uneconomical and labor-intensive at scale.",
        "Account for rebar or wire mesh separately — this calculator estimates concrete volume only, not reinforcement.",
        "Concrete cures (not dries). Keep the surface moist for at least 7 days after pouring to reach full design strength.",
      ]}
      faqs={[
        {
          question: "How many cubic yards of concrete do I need for a 10×10 foot slab at 4 inches thick?",
          answer:
            "A 10×10 slab at 4 inches thick equals 400 cubic inches of depth, or 33.3 cubic feet (10 × 10 × 0.333 ft). Dividing by 27 gives 1.23 cubic yards. Adding a standard 10% waste factor brings that to about 1.35 cubic yards. Most suppliers round to the nearest quarter yard, so you would order 1.5 yards.",
        },
        {
          question: "How do I convert cubic feet to cubic yards for a concrete order?",
          answer:
            "Divide cubic feet by 27. One cubic yard equals 27 cubic feet (3 ft × 3 ft × 3 ft). So a slab that calculates to 54 cubic feet equals 2 cubic yards. Always add your waste factor before placing the order.",
        },
        {
          question: "How many 80lb bags of concrete do I need per cubic yard?",
          answer:
            "An 80lb bag of standard pre-mix concrete yields approximately 0.60 cubic feet. Since one cubic yard equals 27 cubic feet, you need 27 ÷ 0.60 = 45 bags per cubic yard. Actual yield varies slightly by brand and mix design, so check the bag label. Use the custom bag yield option in the calculator if your product specifies a different yield.",
        },
        {
          question: "Should I order more concrete than the calculator says?",
          answer:
            "Yes. The calculator already applies a waste factor (10% by default), but you should also round up to the nearest quarter yard when placing a ready-mix order. It is much cheaper to have a small amount left over than to run short mid-pour, which creates a cold joint — a structural weak point.",
        },
        {
          question: "What thickness should a concrete driveway be?",
          answer:
            "Residential driveways for standard passenger vehicles are typically 4–6 inches thick. If you park heavy trucks or RVs, use 6 inches minimum. Commercial driveways or loading areas often require 8 inches or more with rebar reinforcement. Always check local building codes and soil conditions with your contractor.",
        },
        {
          question: "Can I use this calculator for a circular or L-shaped slab?",
          answer:
            "This calculator handles rectangular slabs. For a circular slab, calculate the area manually (π × radius²) and enter the equivalent rectangular dimensions, or break an L-shaped slab into two rectangles, calculate each, and add the results. A 10–15% waste factor is especially important for non-rectangular shapes.",
        },
      ]}
      relatedCalculators={[
        {
          name: "Excavation Volume and Cost Calculator",
          href: "/calculators/construction-and-building/excavation-volume-and-cost-calculator",
          description:
            "Estimate the soil volume, truck loads, and total excavation cost before pouring your slab foundation.",
        },
        {
          name: "Wall Framing Calculator",
          href: "/calculators/construction-and-building/wall-framing-calculator",
          description:
            "Calculate stud count, plate lengths, and header sizes for any framed wall above the slab.",
        },
        {
          name: "Soil and Mulch Calculator",
          href: "/calculators/landscaping-and-outdoor/soil-and-mulch-calculator",
          description:
            "Estimate the volume of fill, gravel base, or topsoil needed around or below a concrete slab.",
        },
        {
          name: "Paint Project Calculator",
          href: "/calculators/painting-and-finishing/paint-project-calculator",
          description:
            "Calculate paint gallons for the walls and surfaces surrounding your new concrete installation.",
        },
      ]}
    >
      <ConcreteSlabCalculatorClient />
    </CalculatorPageLayout>
  )
}
