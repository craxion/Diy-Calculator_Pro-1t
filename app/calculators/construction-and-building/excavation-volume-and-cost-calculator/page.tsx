import type { Metadata } from "next"
import { buildCalculatorMetadata } from "@/lib/seo/metadata"
import { CalculatorPageLayout } from "@/components/calculator-page-layout"
import ExcavationCalculatorClient from "@/components/calculators/excavation-calculator/excavation-calculator-client"

export const metadata: Metadata = buildCalculatorMetadata({
  calculatorName: "Excavation Volume and Cost Calculator — Soil, Truck Loads, Labor",
  description:
    "Calculate excavation volume in cubic yards for rectangular, trench, and circular digs. Estimate soil weight, truck load count, disposal cost, labor, and equipment expenses for any earthwork project.",
  categorySlug: "construction-and-building",
  calculatorSlug: "excavation-volume-and-cost-calculator",
})

export default function ExcavationCalculatorPage() {
  return (
    <CalculatorPageLayout
      heading="Excavation Volume and Cost Calculator"
      intro="Enter your excavation shape and dimensions to get the volume in cubic yards, the estimated soil weight, the number of truck loads required, and a full cost breakdown covering disposal, labor, and equipment."
      category="Construction and Building"
      canonicalPath="/calculators/construction-and-building/excavation-volume-and-cost-calculator"
      schemaDescription="Calculate excavation volume, soil weight, truck loads, and total project cost for rectangular, trench, and circular digs. Supports soil swell factors, custom density, and per-unit disposal costs."
      schemaCategory="Construction and Building"
      breadcrumbs={[
        { name: "All Calculators", href: "/calculators" },
        { name: "Construction and Building", href: "/calculators/construction-and-building" },
        {
          name: "Excavation Volume and Cost Calculator",
          href: "/calculators/construction-and-building/excavation-volume-and-cost-calculator",
        },
      ]}
      aboutCopy={
        <>
          <p>
            Earthwork estimates are notoriously difficult because soil changes volume when it is disturbed. A cubic
            yard of undisturbed loam in the ground can expand to 1.25 cubic yards when excavated — a phenomenon called
            swell. If you are ordering trucks based on in-ground volume, you will underestimate the number of loads
            and the disposal cost. This calculator applies the swell factor automatically so your truck count reflects
            what actually leaves the site.
          </p>
          <p>
            Use the tool to estimate volume for rectangular areas (foundations, basement floors, pools), trenches
            (utility lines, footings, drainage), and circular holes (piers, posts, dry wells). All cost inputs are
            optional — you can use the calculator purely for volume and weight if cost estimation is not your goal.
          </p>
        </>
      }
      howToSteps={[
        "Select your excavation shape: Rectangular Area for foundations and pools, Trench for utility lines and footings, or Circular for piers and post holes.",
        "Enter the dimensions for your chosen shape. Rectangular needs length, width, and depth. Trench needs length, top width, bottom width, and depth. Circular needs diameter and depth.",
        "Select your soil type from the dropdown. The calculator pre-fills the swell factor and density for common soils. Choose Custom to enter your own lab values.",
        "Review or adjust the swell factor. Higher clay content means more swell — typically 30–40% for clay vs. 10–15% for sandy soil.",
        "Enter disposal cost, truck capacity, and labor/equipment rates if you want a full cost estimate. Leave blank for volume and weight only.",
        "Click Calculate to see the results. The volume and weight figures update live as you type.",
      ]}
      methodology={
        <>
          <p>
            <strong>Rectangular volume:</strong> Length × Width × Depth (all converted to feet).
          </p>
          <p>
            <strong>Trench volume:</strong> ((Top Width + Bottom Width) ÷ 2) × Depth × Length — the
            prismatoid formula for a trapezoidal cross-section.
          </p>
          <p>
            <strong>Circular volume:</strong> π × (Diameter ÷ 2)² × Depth.
          </p>
          <p>
            <strong>Swell adjustment:</strong> Bank Volume (in-ground) × (1 + Swell Factor) = Loose Volume (in
            truck). Truck loads = Loose Volume ÷ Truck Capacity.
          </p>
          <p>
            <strong>Weight:</strong> Bank Volume × Soil Density (lb/ft³ or kg/m³, converted as needed).
          </p>
          <p>
            <strong>Total cost:</strong> (Disposal cost per unit × volume in that unit) + (Labor rate × labor
            hours) + (Equipment rate × equipment hours).
          </p>
        </>
      }
      useCases={[
        "Estimating truck count and disposal cost for a residential foundation dig before calling contractors.",
        "Calculating the volume of soil to remove when installing an in-ground pool or cistern.",
        "Estimating trench length and volume for a drainage pipe, gas line, or irrigation system.",
        "Preparing a material takeoff for a commercial site preparation bid.",
        "Sizing a septic system excavation or leach field trench.",
        "Calculating the weight of excavated material to ensure trucks are not over legal road load limits.",
      ]}
      tips={[
        "Always use the loose (swell-adjusted) volume for truck count — the in-ground volume will consistently underestimate loads.",
        "Verify your soil density with a local geotechnical report for large jobs — estimating with average values can introduce significant error.",
        "Trench bottom width is often narrower than the top due to sloped walls for safety. Enter both if your trench has sloped sides.",
        "Disposal cost varies dramatically by region and soil type. Get a quote from your hauler before using this estimate in a formal bid.",
        "Factor in dewatering costs separately if the excavation will encounter groundwater — this calculator does not account for water removal.",
        "For deep excavations, check your local OSHA regulations on shoring requirements — this affects both safety and cost.",
      ]}
      faqs={[
        {
          question: "What is soil swell and why does it matter for excavation?",
          answer:
            "Swell (or bulking) is the increase in volume that occurs when undisturbed soil is excavated. A cubic yard of in-ground clay can expand to 1.35 cubic yards or more when loosened. This matters because truck capacity is measured in loose volume, so you need more loads than the in-ground volume suggests. The swell factor used in this calculator converts bank measure (in-ground) to loose measure (in truck).",
        },
        {
          question: "How do I calculate the number of dump truck loads for my excavation?",
          answer:
            "First calculate the loose volume: Bank Volume (yd³) × (1 + swell fraction). Then divide by the truck's payload capacity in cubic yards. A typical 14-yd³ tandem-axle dump truck carrying sandy loam with 15% swell would need (1.15 × bank volume) ÷ 14 loads. The calculator performs this automatically when you enter your truck capacity.",
        },
        {
          question: "What is the difference between bank, loose, and compacted volume?",
          answer:
            "Bank volume is the undisturbed in-ground measurement — what your dimensions tell you. Loose volume is what you get after excavation, swelled by soil disturbance — used for truck loads and disposal. Compacted volume is smaller than bank volume and applies when you are using fill material — fill settles when compacted. This calculator handles bank-to-loose conversion via the swell factor.",
        },
        {
          question: "How deep can I excavate without shoring?",
          answer:
            "OSHA requires protective systems (shoring, sloping, or shielding) for excavations 5 feet or deeper in most soil conditions. Some soft or unstable soils require protection at lesser depths. This is a safety regulation, not just a recommendation — check your local building department and OSHA 29 CFR 1926 Subpart P before digging.",
        },
        {
          question: "Can I use this calculator for a pool excavation?",
          answer:
            "Yes. Treat a rectangular pool as a rectangular excavation. For a pool with a deep end, split it into two rectangles (shallow and deep sections), calculate each separately, and add the results. The calculator does not handle curved or kidney shapes — for those, estimate the area in square feet and multiply by the average depth to get cubic feet, then divide by 27 for cubic yards.",
        },
        {
          question: "How accurate are the soil density presets?",
          answer:
            "The preset values are industry-standard averages. Actual density varies with moisture content, compaction history, and local geology. For small residential projects, the presets are accurate enough for an order-of-magnitude estimate. For commercial bids or any project where truck count and disposal cost are significant budget items, get a soil test from a geotechnical lab.",
        },
      ]}
      relatedCalculators={[
        {
          name: "Concrete Slab Calculator",
          href: "/calculators/construction-and-building/concrete-slab-calculator",
          description:
            "Calculate the concrete volume for the slab or foundation that sits in your excavation.",
        },
        {
          name: "Wall Framing Calculator",
          href: "/calculators/construction-and-building/wall-framing-calculator",
          description:
            "Estimate lumber for the framed walls that follow after your foundation is in place.",
        },
        {
          name: "Soil and Mulch Calculator",
          href: "/calculators/landscaping-and-outdoor/soil-and-mulch-calculator",
          description:
            "Calculate fill soil volume if you need to backfill around the excavated area.",
        },
        {
          name: "Water Flow (GPM) Calculator",
          href: "/calculators/landscaping-and-outdoor/water-flow-gpm-calculator",
          description:
            "Estimate drainage flow rate if your excavation requires a dewatering or drainage plan.",
        },
      ]}
    >
      <ExcavationCalculatorClient />
    </CalculatorPageLayout>
  )
}
