"use client"

import { useCatalogParams } from "@/hooks/use-catalog-params"
import { Button } from "@/components/ui/button"
import { searchProducts } from "@/lib/catalog"
import { CatalogSearch } from "@/components/catalog-search"
import { categories } from "@/components/discover/discover-categories"
import { DataProductsList } from "./data-products-list"

export function DataProductsFilters() {
  const { query, setQuery, params, update } = useCatalogParams()
  const filters = ["All Products", "Analytics", "Dashboards", "Reports", "Visualizations", "APIs"]
  const activeFilter = filters.find((filter) => filter === params.get("category")) ?? "All Products"
  const category = categories.find((item) => item.name === activeFilter)
  const items = searchProducts(query).filter((item) => {
    if (activeFilter === "Analytics") return item.tags.includes("analytics")
    return !category || category.featuredIds.includes(item.id)
  })

  return (
    <>
      <CatalogSearch label="Search data products" query={query} onChange={setQuery} />
      <div className="mt-4 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            className="px-3 py-2 text-sm rounded-md bg-gray-100 hover:bg-gray-200 aria-pressed:bg-orange-700 aria-pressed:text-white"
            aria-pressed={activeFilter === filter}
            onClick={() => update({ category: filter })}
          >
            {filter}
          </button>
        ))}
        <Button variant="outline" onClick={() => update({ q: "", category: "" })}>
          Clear Filters
        </Button>
      </div>
      <section className="mt-8 scroll-mt-6" id="results" tabIndex={-1}>
        <h2 role="status" className="text-xl font-bold mb-4">
          {items.length ? `Data Products (${items.length})` : "No matching data products"}
        </h2>
        <DataProductsList items={items} />
      </section>
    </>
  )
}
