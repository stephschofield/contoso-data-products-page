import Image from "next/image"
import { CatalogLink } from "@/components/catalog-link"
import { PreviewTabs } from "./preview-link"
import { TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileSpreadsheet, Database, Code, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { datasets, datasetAccess } from "@/lib/datasets"
import type { Product } from "@/lib/products"

const relatedDatasets: Record<number, number[]> = {
  1: [5, 3], 2: [5], 3: [6], 4: [5], 5: [2], 6: [8], 7: [3, 1], 8: [7], 9: [6, 1],
}

export function ProductContent({ product }: { product: Product }) {
  const productId = product.id
  const hasExamples = productId === 1 || productId === 4
  const related = datasets.filter((item) => relatedDatasets[productId]?.includes(item.id))

  return (
    <section id="preview" tabIndex={-1} className="scroll-mt-4 bg-white rounded-lg border border-gray-200 overflow-hidden">
      <h2 className="text-xl font-semibold p-6">Data Product Contents</h2>
      <PreviewTabs hasExamples={hasExamples}>
        <TabsList className="h-auto flex-wrap bg-gray-50 border-y w-full justify-start rounded-none">
          <TabsTrigger value="dashboard">Preview</TabsTrigger>
          <TabsTrigger value="datasets">Datasets</TabsTrigger>
          {hasExamples && <TabsTrigger value="api">API</TabsTrigger>}
        </TabsList>
        <TabsContent value="dashboard" className="p-4 sm:p-6">
          {product.access === "restricted" ? (
            <div className="space-y-4 rounded-lg bg-gray-50 px-4 py-12 text-center">
              <Lock className="mx-auto h-8 w-8 text-gray-500" />
              <h3 className="font-semibold">Access required for {product.title}</h3>
              <Button asChild className="h-auto whitespace-normal">
                <CatalogLink href={`/request-access/${product.id}`}>Request Dashboard Access</CatalogLink>
              </Button>
            </div>
          ) : (
            <figure>
              <Image src={product.image} alt={product.title} width={900} height={500} className="w-full h-auto rounded-lg" />
              <figcaption className="mt-3 text-sm text-gray-600">{product.title} · Sample preview</figcaption>
            </figure>
          )}
        </TabsContent>
        <TabsContent value="datasets" className="space-y-4 p-4">
          <h3 className="font-semibold">Related datasets</h3>
          {related.map((item) => (
            <CatalogLink key={item.id} className="block underline" href={`/datasets/${item.id}`}>
              {item.title} · {datasetAccess(item)}
            </CatalogLink>
          ))}
          {hasExamples && (
            <details className="[overflow-wrap:anywhere]">
              <summary className="mb-3 cursor-pointer">Example files</summary>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <FileSpreadsheet className="h-8 w-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium">
                      {productId === 4 ? "course_enrollment_summary.csv" : "student_demographics_summary.csv"}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {productId === 4
                        ? "Aggregated course enrollment data by term, college, and program (3.8 MB)"
                        : "Aggregated student demographic data by term, college, and program (4.2 MB)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <FileSpreadsheet className="h-8 w-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium">
                      enrollment_trends_5yr.xlsx
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {productId === 4
                        ? "Five-year course enrollment trends with detailed breakdowns (4.2 MB)"
                        : "Five-year enrollment trends with demographic breakdowns (3.8 MB)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <Database className="h-8 w-8 text-contoso-blue flex-shrink-0" />
                  <div>
                    <h3 className="font-medium">
                      {productId === 4 ? "course_scheduling_data.json" : "geographic_distribution.json"}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {productId === 4
                        ? "Course scheduling and room utilization data for optimization (2.8 MB)"
                        : "Geographic distribution data for mapping visualizations (2.1 MB)"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                  <FileSpreadsheet className="h-8 w-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium">
                      {productId === 4 ? "waitlist_analysis.xlsx" : "retention_graduation_rates.xlsx"}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {productId === 4
                        ? "Analysis of waitlist patterns and course demand (1.7 MB)"
                        : "Retention and graduation rates by demographic groups (1.5 MB)"}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          )}
        </TabsContent>
        {hasExamples && (
          <TabsContent value="api" className="p-4">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">API Access</h3>
                <p className="text-gray-700">
                  {productId === 4
                    ? "This example illustrates a RESTful API for programmatic access to course enrollment data. The API supports filtering, aggregation, and time-series analysis."
                    : "This example illustrates a RESTful API for programmatic access to student demographic data. The API supports filtering, aggregation, and time-series analysis."}
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h4 className="text-sm font-medium mb-2">Example API Endpoint</h4>
                <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm overflow-x-auto">
                  {productId === 4
                    ? "https://api.data.contoso.edu/v1/course-enrollments"
                    : "https://api.data.contoso.edu/v1/student-demographics"}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Example Request</h4>
                <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm overflow-x-auto">
                  <Code className="inline-block h-4 w-4 mr-2 text-blue-400" />
                  {productId === 4
                    ? "GET /v1/course-enrollments?year=2023&term=fall&department=CSCI"
                    : "GET /v1/student-demographics?year=2023&term=fall&college=engineering"}
                </div>
              </div>

              <CatalogLink href="/documentation#api" className="block underline">API Documentation</CatalogLink>
            </div>
          </TabsContent>
        )}
      </PreviewTabs>
    </section>
  )
}
