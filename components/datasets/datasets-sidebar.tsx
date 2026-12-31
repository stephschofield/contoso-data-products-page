"use client"

import Link from "next/link"
import { CatalogLink } from "@/components/catalog-link"
import { usePathname } from "next/navigation"
import { Compass, Database, Package, FileQuestion, BarChart2, LifeBuoy, Lock } from "lucide-react"

const links = [
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/datasets", label: "Datasets", icon: Database },
  { href: "/data-products", label: "Data Products", icon: Package },
  { href: "/discover/category/reports", label: "Reports", icon: BarChart2 },
  { href: "/help#access", label: "Request access", icon: Lock },
  { href: "/documentation", label: "Documentation", icon: FileQuestion },
  { href: "/help#support", label: "Support", icon: LifeBuoy },
]

export function DatasetsSidebar() {
  const pathname = usePathname()

  return (
    <nav aria-label="Catalog" className="flex flex-wrap gap-1 border-b p-2 md:w-48 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
      {links.map(({ href, label, icon: Icon }) => {
        const NavigationLink = href.startsWith("/help") ? CatalogLink : Link
        return (
          <NavigationLink
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            className="flex items-center gap-2 rounded-md p-2 text-sm text-gray-700 hover:bg-gray-100 aria-[current=page]:bg-orange-50 aria-[current=page]:text-orange-800"
          >
            <Icon className="h-4 w-4" />
            {label}
          </NavigationLink>
        )
      })}
    </nav>
  )
}
