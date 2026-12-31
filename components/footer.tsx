import Link from "next/link"
import { CatalogLink } from "@/components/catalog-link"

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 py-4 bg-white">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} Data Products Discovery. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-600">
          <CatalogLink href="/help#access" className="hover:underline">Access</CatalogLink>
          <Link href="/documentation" className="hover:underline">Documentation</Link>
          <CatalogLink href="/help" className="hover:underline">Help Center</CatalogLink>
        </div>
      </div>
    </footer>
  )
}
