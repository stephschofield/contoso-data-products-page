import Image from "next/image"
import { Lock, Star, Users, BarChart2, PieChart, TrendingUp, Award, BookOpen } from "lucide-react"
import { CatalogLink } from "@/components/catalog-link"
import type { Product } from "@/lib/products"

export function DataProductsList({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {items.map((product) => (
        <CatalogLink
          href={`/discover/product/${product.id}`}
          key={product.id}
          className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="relative aspect-square">
            <Image
              src={product.image || "/placeholder.svg?height=300&width=300&text=No+Image"}
              alt={product.title}
              fill
              className="object-cover"
            />
            {product.access === "restricted" && (
              <div className="absolute top-2 left-2 bg-[#9e1b32]/90 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1">
                <Lock className="h-3 w-3" />
                <span>Restricted</span>
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="font-medium text-lg">{product.title}</h3>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description}</p>

            <div className="mt-3 flex justify-between items-center">
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>{product.rating ?? "Unrated"}</span>
              </div>

              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Users className="h-4 w-4 text-gray-500" />
                <span>{product.users}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
              <div className="text-xs text-gray-500">Updated {product.updatedDays} {product.updatedDays === 1 ? "day" : "days"} ago</div>

              <div className="flex space-x-1">
                {product.tags.includes("dashboard") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-blue-100 rounded-full">
                    <BarChart2 className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                )}
                {product.tags.includes("analytics") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-purple-100 rounded-full">
                    <TrendingUp className="h-3.5 w-3.5 text-purple-600" />
                  </div>
                )}
                {product.tags.includes("visualization") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-green-100 rounded-full">
                    <PieChart className="h-3.5 w-3.5 text-green-600" />
                  </div>
                )}
                {product.tags.includes("alumni") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-amber-100 rounded-full">
                    <Award className="h-3.5 w-3.5 text-amber-600" />
                  </div>
                )}
                {product.tags.includes("careers") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-indigo-100 rounded-full">
                    <BookOpen className="h-3.5 w-3.5 text-indigo-600" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </CatalogLink>
      ))}
    </div>
  )
}
