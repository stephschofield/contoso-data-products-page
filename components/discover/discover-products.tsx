import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lock, Users, Clock, ExternalLink } from "lucide-react"
import { CatalogLink } from "@/components/catalog-link"
import { products, type Product } from "@/lib/products"

export function DiscoverProducts({ items = products, ids }: { items?: Product[]; ids?: number[] }) {
  const visibleProducts = ids ? items.filter((product) => ids.includes(product.id)) : items

  return (
    <div className="space-y-4">
      {visibleProducts.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg border border-gray-200 p-4 hover:border-contoso-blue hover:shadow-sm transition-all"
        >
          <div className="flex flex-col gap-4 md:flex-row">
            <CatalogLink href={`/discover/product/${product.id}`} className="flex-shrink-0 self-start">
              <Image
                src={product.image || "/placeholder.svg?height=120&width=120&text=No+Image"}
                alt={product.title}
                width={120}
                height={120}
                className="rounded-md object-cover"
              />
            </CatalogLink>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between items-start gap-2">
                <div>
                  <h3 className="font-bold text-lg"><CatalogLink className="hover:underline" href={`/discover/product/${product.id}`}>{product.title}</CatalogLink></h3>
                  <p className="text-sm text-gray-500">{product.department}</p>
                </div>

                {product.access === "restricted" ? (
                  <Badge
                    variant="outline"
                    className="flex items-center gap-1 bg-yellow-50 text-yellow-700 border-yellow-200"
                  >
                    <Lock className="h-3 w-3" />
                    <span>Restricted Access</span>
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Public
                  </Badge>
                )}
              </div>

              <p className="mt-2 text-gray-600">{product.description}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{product.users} users</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>
                      Updated {product.updatedDays} {product.updatedDays === 1 ? "day" : "days"} ago
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <CatalogLink href={`/discover/product/${product.id}`}>View Details</CatalogLink>
                  </Button>

                  {product.access === "restricted" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-amber-500 bg-amber-50 text-amber-700 hover:bg-amber-100 hover:text-amber-800"
                      asChild
                    >
                      <CatalogLink href={`/request-access/${product.id}`}>
                        Request Now
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </CatalogLink>
                    </Button>
                  ) : (
                    <Button asChild size="sm" className="bg-sky-700 hover:bg-sky-800 text-white">
                      <CatalogLink href={`/discover/product/${product.id}#preview`}>View Preview</CatalogLink>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
