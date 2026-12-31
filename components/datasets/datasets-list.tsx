import Image from "next/image"
import { Lock, FileSpreadsheet, BarChart, PieChart, Database, FileText, FileCode } from "lucide-react"
import { CatalogLink } from "@/components/catalog-link"
import { datasets, datasetAccess, type Dataset } from "@/lib/datasets"

export function DatasetsList({ type, items = datasets }: { type?: string; items?: Dataset[] }) {
  const visibleDatasets = type ? items.filter((dataset) => dataset.type === type) : items

  const getTypeColor = (type: string) => {
    const colors = {
      tabular: "bg-green-100 text-green-600",
      relational: "bg-blue-100 text-blue-600",
      analytics: "bg-purple-100 text-purple-600",
      visualization: "bg-yellow-100 text-yellow-600",
      documents: "bg-red-100 text-red-600",
      raw: "bg-gray-100 text-gray-600",
    }
    return colors[type as keyof typeof colors] || "bg-gray-100 text-gray-600"
  }

  const getTypeIcon = (type: string) => {
    const icons = {
      tabular: <FileSpreadsheet className="h-3.5 w-3.5" />,
      relational: <Database className="h-3.5 w-3.5" />,
      analytics: <BarChart className="h-3.5 w-3.5" />,
      visualization: <PieChart className="h-3.5 w-3.5" />,
      documents: <FileText className="h-3.5 w-3.5" />,
      raw: <FileCode className="h-3.5 w-3.5" />,
    }
    return icons[type as keyof typeof icons] || <Database className="h-3.5 w-3.5" />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {visibleDatasets.map((dataset) => (
        <div
          key={dataset.id}
          className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="relative h-40">
            <Image src={dataset.image || "/placeholder.svg"} alt={dataset.title} fill className="object-cover" />
            <div className={`absolute top-2 left-2 px-2 py-1 rounded-md ${getTypeColor(dataset.type)}`}>
              <div className="flex items-center gap-1">
                {getTypeIcon(dataset.type)}
                <span className="text-xs font-medium">{dataset.typeLabel}</span>
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex flex-wrap gap-1 justify-between items-start">
              <h3 className="font-medium text-lg"><CatalogLink className="hover:underline" href={`/datasets/${dataset.id}`}>{dataset.title}</CatalogLink></h3>
            </div>

            <div className="mt-2 text-sm text-gray-600">
              <div className="flex flex-wrap gap-1 justify-between">
                <span>{dataset.author}</span>
                <span>Updated {dataset.updatedDays} days ago</span>
              </div>

              <div className="flex flex-wrap gap-1 justify-between mt-1">
                <div className="flex items-center gap-1">
                  <span>Usability {dataset.usability}</span>
                </div>
                <span>{dataset.size}</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1 justify-between items-center">
              <div className="flex space-x-1">
                {dataset.icons.includes("excel") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-green-100 rounded-full">
                    <FileSpreadsheet className="h-3.5 w-3.5 text-green-600" />
                  </div>
                )}
                {dataset.icons.includes("pie") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-blue-100 rounded-full">
                    <PieChart className="h-3.5 w-3.5 text-blue-600" />
                  </div>
                )}
                {dataset.icons.includes("chart") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-purple-100 rounded-full">
                    <BarChart className="h-3.5 w-3.5 text-purple-600" />
                  </div>
                )}
                {dataset.icons.includes("database") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-yellow-100 rounded-full">
                    <Database className="h-3.5 w-3.5 text-yellow-600" />
                  </div>
                )}
                {dataset.icons.includes("document") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-red-100 rounded-full">
                    <FileText className="h-3.5 w-3.5 text-red-600" />
                  </div>
                )}
                {dataset.icons.includes("code") && (
                  <div className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full">
                    <FileCode className="h-3.5 w-3.5 text-gray-600" />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 text-gray-600">
                  <span className="text-xs">{datasetAccess(dataset)} ·</span>
                  <span className="text-sm">{dataset.downloads} downloads</span>
                </div>

                {dataset.isPrivate && <Lock className="h-4 w-4 text-gray-500" />}
              </div>
            </div>

            <div className="mt-4">
              <CatalogLink
                href={`/datasets/${dataset.id}`}
                className={`w-full flex justify-center py-2 px-4 rounded-md text-sm font-medium ${
                  dataset.isRestricted
                    ? "bg-amber-50 text-amber-700 border border-amber-300 hover:bg-amber-100 hover:text-amber-800"
                    : "bg-contoso-blue hover:bg-contoso-blue/90 text-white"
                }`}
              >
                {dataset.isRestricted ? "View access requirements" : "View dataset details"}
              </CatalogLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
