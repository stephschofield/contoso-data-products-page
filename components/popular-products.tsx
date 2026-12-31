import Link from "next/link"
import { CatalogLink } from "@/components/catalog-link"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { popularProducts } from "@/lib/products"

export function PopularProducts() {
  return (
    <section className="w-full py-12 md:py-24 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Popular Data Products</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Discover our most requested dashboards and analytics tools
            </p>
          </div>
        </div>

        <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
          {popularProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="aspect-video relative bg-muted">
                <Image src={product.image || "/placeholder.svg"} alt={product.title} fill className="object-cover" />
              </div>
              <CardHeader className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="capitalize">{product.tags[0]}</Badge>
                  <Badge variant="secondary" className="capitalize">{product.access}</Badge>
                </div>
                <CardTitle className="text-lg"><CatalogLink href={`/discover/product/${product.id}`}>{product.title}</CatalogLink></CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <Button asChild className="w-full">
                  {product.access === "restricted" ? (
                    <CatalogLink href={`/request-access/${product.id}`}>Request Access</CatalogLink>
                  ) : (
                    <CatalogLink href={`/discover/product/${product.id}#preview`}>View Preview</CatalogLink>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Link
            href="/data-products"
            className="inline-flex items-center justify-center rounded-md bg-contoso-orange px-6 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-contoso-orange/90 focus-visible:outline-none focus-visible:ring-1"
          >
            View All Data Products
          </Link>
        </div>
      </div>
    </section>
  )
}
