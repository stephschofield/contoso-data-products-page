import { notFound } from "next/navigation"
import { findProduct } from "@/lib/products"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductHeader } from "@/components/discover/product-header"
import { ProductDetails } from "@/components/discover/product-details"
import { ProductContent } from "@/components/discover/product-content"
import { ProductAccess } from "@/components/discover/product-access"
import { ProductRelated } from "@/components/discover/product-related"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = findProduct(id)
  if (!product) notFound()

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1">
        <ProductHeader product={product} />

        <div className="container px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="min-w-0 lg:col-span-2 space-y-8">
              <ProductDetails product={product} />
              <ProductContent product={product} />
            </div>

            <div className="space-y-8">
              <ProductAccess product={product} />
              <ProductRelated product={product} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
