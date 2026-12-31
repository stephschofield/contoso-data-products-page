import Link from "next/link"
import { CatalogLink } from "@/components/catalog-link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { datasets, datasetAccess } from "@/lib/datasets"
import { Database } from "lucide-react"

export function FeaturedDatasets() {
  return (
    <section className="w-full py-12 md:py-24 bg-white">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Featured Datasets</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our most popular and valuable datasets
            </p>
          </div>
        </div>

        <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-4">
          {datasets.filter((dataset) => [5, 6, 7, 8].includes(dataset.id)).map((dataset) => (
            <Card key={dataset.id} className="flex flex-col overflow-hidden">
              <CardHeader className="p-4">
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-contoso-orange" />
                  <Badge variant="outline">{dataset.typeLabel}</Badge>
                </div>
                <CardTitle className="text-lg mt-2">{dataset.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 flex-1 text-sm text-muted-foreground">
                {dataset.author} · {dataset.size} · {datasetAccess(dataset)}
              </CardContent>
              <CardFooter className="p-4 border-t bg-muted/50">
                <CatalogLink href={`/datasets/${dataset.id}`} className="text-sm font-medium text-contoso-orange hover:underline">
                  View Dataset →
                </CatalogLink>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <Link
            href="/datasets"
            className="inline-flex items-center justify-center rounded-md bg-contoso-orange px-6 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-contoso-orange/90 focus-visible:outline-none focus-visible:ring-1"
          >
            View All Datasets
          </Link>
        </div>
      </div>
    </section>
  )
}
