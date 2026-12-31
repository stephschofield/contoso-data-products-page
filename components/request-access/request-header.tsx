import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Lock } from "lucide-react"
import type { Product } from "@/lib/products"

export function RequestAccessHeader({ product }: { product: Product }) {
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row gap-6 sm:items-center">
        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
          <Image src={product.image || "/placeholder.svg"} alt={product.title} fill className="object-cover" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <Badge variant="outline" className="flex items-center gap-1 bg-yellow-50 text-yellow-700 border-yellow-200">
              <Lock className="h-3 w-3" />
              <span>{product.access === "restricted" ? "Restricted Access" : "Additional access"}</span>
            </Badge>
          </div>
          <p className="text-gray-500">{product.department}</p>
          <p className="mt-2 text-gray-700">{product.description}</p>
        </div>
      </div>
    </div>
  )
}
