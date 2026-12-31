import Image from "next/image"
import { CatalogLink } from "@/components/catalog-link"
import { products, type Product } from "@/lib/products"
import { categories } from "./discover-categories"

export function ProductRelated({ product }: { product: Product }) {
  const groups = categories.filter((group) => group.featuredIds.includes(product.id))
  const relatedProducts = products
    .filter((item) => item.id !== product.id && groups.some((group) => group.featuredIds.includes(item.id)))
    .slice(0, 3)

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="font-semibold">Related Data Products</h2>
      </div>

      <div className="p-4">
        <div className="space-y-4">
          {relatedProducts.map((product) => (
            <CatalogLink
              href={`/discover/product/${product.id}`}
              key={product.id}
              className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-md transition-colors"
            >
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.title}
                width={50}
                height={50}
                className="rounded-md object-cover"
              />
              <span className="text-sm font-medium text-gray-700 hover:text-[#9e1b32]">{product.title}</span>
            </CatalogLink>
          ))}
        </div>
      </div>
    </div>
  )
}
