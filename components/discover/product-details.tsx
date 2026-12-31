import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"
import { categories } from "./discover-categories"

export function ProductDetails({ product }: { product: Product }) {
  const groups = categories.filter((category) => category.featuredIds.includes(product.id))

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <Tabs defaultValue="overview">
        <TabsList className="bg-gray-50 border-b border-gray-200 w-full flex-wrap h-auto justify-start rounded-none p-0">
          <TabsTrigger
            value="overview"
            className="px-3 sm:px-6 py-3 data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-[#9e1b32] data-[state=active]:shadow-none rounded-none"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="metadata"
            className="px-3 sm:px-6 py-3 data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-[#9e1b32] data-[state=active]:shadow-none rounded-none"
          >
            Metadata
          </TabsTrigger>
          <TabsTrigger
            value="usage"
            className="px-3 sm:px-6 py-3 data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-[#9e1b32] data-[state=active]:shadow-none rounded-none"
          >
            Usage Guidelines
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="p-6">
          <h2 className="text-xl font-semibold mb-4">About this Data Product</h2>

          <p className="text-gray-700 mb-4">
            {product.id === 1
              ? "Explore student demographics by age, gender, ethnicity, geographic origin, major, and enrollment status."
              : product.description}
          </p>
          <p className="text-sm text-gray-600 mb-3">Owner · {product.department}</p>
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => <Badge key={tag} variant="secondary">{tag}</Badge>)}
          </div>
        </TabsContent>

        <TabsContent value="metadata" className="p-6">
          <h2 className="text-xl font-semibold mb-4">Metadata</h2>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <dt>Product ID</dt><dd>{product.id}</dd>
            <dt>Department</dt><dd>{product.department}</dd>
            <dt>Categories</dt><dd>{groups.map((group) => group.name).join(", ")}</dd>
            <dt>Last updated</dt><dd>{product.updatedDays} {product.updatedDays === 1 ? "day" : "days"} ago</dd>
            <dt>Access</dt><dd className="capitalize">{product.access}</dd>
          </dl>
        </TabsContent>

        <TabsContent value="usage" className="space-y-3 p-6">
          <h2 className="text-xl font-semibold">Usage Guidelines</h2>
          <p>Confirm permitted uses with {product.department} before sharing or publishing data.</p>
          <p>Credit University of Contoso, {product.department}, {product.title}.</p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
