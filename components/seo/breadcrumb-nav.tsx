import Link from "next/link"
import { ChevronRight, Home } from "lucide-react"
import type { BreadcrumbItem } from "@/lib/seo/schema"
import { breadcrumbSchema } from "@/lib/seo/schema"
import { JsonLd } from "./json-ld"

interface BreadcrumbNavProps {
  items: BreadcrumbItem[]
}

/**
 * Renders visible breadcrumb navigation AND injects BreadcrumbList JSON-LD.
 * The first item is always "Home" — pass only the items after home.
 */
export function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  const allItems: BreadcrumbItem[] = [{ name: "Home", href: "/" }, ...items]

  return (
    <>
      <JsonLd data={breadcrumbSchema(allItems)} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-medium-grey">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1

            return (
              <li key={item.href} className="flex items-center gap-1">
                {index === 0 ? (
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 hover:text-primary-orange transition-colors"
                    aria-label="Home"
                  >
                    <Home className="h-3.5 w-3.5" />
                    <span className="sr-only">Home</span>
                  </Link>
                ) : isLast ? (
                  <span className="text-dark-grey font-medium" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-primary-orange transition-colors">
                    {item.name}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
