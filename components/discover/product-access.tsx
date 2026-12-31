import { CatalogLink } from "@/components/catalog-link"
import { Button } from "@/components/ui/button"
import { PreviewLink } from "./preview-link"
import type { Product } from "@/lib/products"

export function ProductAccess({ product }: { product: Product }) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white">
      <h2 className="border-b bg-gray-50 p-4 font-semibold">Access Management</h2>
      <div className="space-y-4 p-4 text-sm">
        {product.access === "restricted" ? (
          <>
            <p>Restricted access requires sign-in and approval from the data steward and department head.</p>
            <Button asChild className="w-full">
              <CatalogLink href={`/request-access/${product.id}`}>Request Now</CatalogLink>
            </Button>
          </>
        ) : (
          <>
            <p>A public preview is available. Individual datasets have their own access requirements.</p>
            <PreviewLink />
          </>
        )}
        <CatalogLink href="/help#access" className="block underline">How access works</CatalogLink>
      </div>
    </section>
  )
}
