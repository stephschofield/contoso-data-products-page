"use client"

import { useCatalogParams } from "@/hooks/use-catalog-params"
import { CatalogLink } from "@/components/catalog-link"
import { datasetAccess } from "@/lib/datasets"
import { searchDatasets, searchProducts } from "@/lib/catalog"
import { Button } from "@/components/ui/button"
import { DiscoverHeader } from "./discover-header"
import { DiscoverFilters, sorts } from "./discover-filters"
import { DiscoverProducts } from "./discover-products"
import { DiscoverCategories } from "./discover-categories"
import { DiscoverPopular } from "./discover-popular"

export function DiscoverCatalog() {
  const { query, setQuery, params, update } = useCatalogParams()
  const excluded = params.getAll("exclude")
  const sort = sorts.find((value) => value === params.get("sort")) ?? "Most Popular"
  const term = query.trim().toLowerCase()
  const active = Boolean(term || excluded.length || sort !== "Most Popular")
  const byTitle = (title: string) => Number(title.toLowerCase().includes(term))
  const products = searchProducts(term)
    .filter((item) => !excluded.includes(item.access) && !excluded.includes(item.department))
    .sort((a, b) => {
      if (sort === "Recently Updated") return a.updatedDays - b.updatedDays
      if (sort === "Name (A-Z)") return a.title.localeCompare(b.title)
      if (sort === "Relevance") return byTitle(b.title) - byTitle(a.title) || b.users - a.users
      return b.users - a.users
    })
  const datasets = term ? searchDatasets(term)
    .filter((item) => !excluded.includes(datasetAccess(item).toLowerCase()))
    .sort((a, b) => {
      if (sort === "Recently Updated") return a.updatedDays - b.updatedDays
      if (sort === "Name (A-Z)") return a.title.localeCompare(b.title)
      if (sort === "Relevance") return byTitle(b.title) - byTitle(a.title) || b.downloads - a.downloads
      return b.downloads - a.downloads
    }) : []

  function reset() {
    update({ q: "", exclude: [], sort: "" })
    requestAnimationFrame(() => document.getElementById("results")?.scrollIntoView())
  }

  return (
    <>
      <DiscoverHeader query={query} onChange={setQuery} />
      <div className="container space-y-10 px-4 py-8 md:py-12">
        {!active && <DiscoverCategories />}
        {!active && <DiscoverPopular />}
        <section id="results" tabIndex={-1} className="scroll-mt-6">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold">{term ? "Search results" : "All Data Products"}</h2>
            <DiscoverFilters
              excluded={excluded}
              toggle={(value) => update({
                exclude: excluded.includes(value) ? excluded.filter((item) => item !== value) : [...excluded, value],
              })}
              sort={sort}
              onSort={(sort) => update({ sort })}
              includeDatasets={Boolean(term)}
            />
          </div>
          <div className="flex flex-wrap gap-2 items-center mb-4">
            <p role="status" className="text-sm text-gray-600">
              {products.length + datasets.length === 0 ? "No matching results" : (
                <>{products.length} data {products.length === 1 ? "product" : "products"}
                  {term && ` · ${datasets.length} ${datasets.length === 1 ? "dataset" : "datasets"}`}
                </>
              )}
            </p>
            {active && <Button variant="link" onClick={reset}>Clear Filters</Button>}
          </div>
          {datasets.length > 0 && (
            <ul className="mb-5 divide-y rounded-lg border bg-white">
              {datasets.map((dataset) => (
                <li key={dataset.id}>
                  <CatalogLink className="block p-4 hover:underline" href={`/datasets/${dataset.id}`}>
                    <strong>{dataset.title}</strong> · Dataset · {dataset.typeLabel} · {datasetAccess(dataset)}
                  </CatalogLink>
                </li>
              ))}
            </ul>
          )}
          <DiscoverProducts items={products} />
        </section>
      </div>
    </>
  )
}
