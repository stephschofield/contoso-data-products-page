"use client"

import { CatalogSearch } from "@/components/catalog-search"
import { datasets, datasetAccess } from "@/lib/datasets"
import { searchDatasets } from "@/lib/catalog"
import { DatasetsList } from "./datasets-list"
import { DatasetTypes } from "./dataset-types"
import { useCatalogParams } from "@/hooks/use-catalog-params"
import { Check, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function DatasetFilters() {
  const { query, setQuery, params, update } = useCatalogParams()
  const datasetTypes = ["All Types", ...new Set(datasets.map((item) => item.typeLabel))]
  const accessTypes = ["All Access", "Public", "Restricted", "Private"]
  const sortOptions = ["Most Recent", "Oldest", "Most Popular", "Highest Usability"]

  const selectedType = datasetTypes.find((type) => type === params.get("type")) ?? "All Types"
  const selectedAccess = accessTypes.find((access) => access === params.get("access")) ?? "All Access"
  const selectedSort = sortOptions.find((sort) => sort === params.get("sort")) ?? "Most Recent"

  const items = searchDatasets(query)
    .filter((item) => selectedType === "All Types" || selectedType === item.typeLabel)
    .filter((item) => selectedAccess === "All Access" || selectedAccess === datasetAccess(item))
    .sort((a, b) => {
      if (selectedSort === "Oldest") return b.updatedDays - a.updatedDays
      if (selectedSort === "Most Popular") return b.downloads - a.downloads
      if (selectedSort === "Highest Usability") return b.usability - a.usability
      return a.updatedDays - b.updatedDays
    })

  function reset() {
    update({ q: "", type: "", access: "", sort: "" })
  }

  return (
    <>
      <CatalogSearch label="Search datasets" query={query} onChange={setQuery} />
      <div className="mt-6 flex flex-wrap gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <span>Type: {selectedType}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuGroup>
              {datasetTypes.map((type) => (
                <DropdownMenuItem
                  key={type}
                  className="flex items-center justify-between"
                  onClick={() => update({ type })}
                >
                  {type}
                  {selectedType === type && <Check className="h-4 w-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <span>Access: {selectedAccess}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuGroup>
              {accessTypes.map((access) => (
                <DropdownMenuItem
                  key={access}
                  className="flex items-center justify-between"
                  onClick={() => update({ access })}
                >
                  {access}
                  {selectedAccess === access && <Check className="h-4 w-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="flex items-center gap-2">
              <span>Sort: {selectedSort}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuGroup>
              {sortOptions.map((option) => (
                <DropdownMenuItem
                  key={option}
                  className="flex items-center justify-between"
                  onClick={() => update({ sort: option })}
                >
                  {option}
                  {selectedSort === option && <Check className="h-4 w-4" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="outline" onClick={reset}>
          Clear Filters
        </Button>
      </div>
      <section className="mt-8 scroll-mt-6" id="results" tabIndex={-1}>
        <h2 role="status" className="text-xl font-bold mb-4">
          {items.length ? `Datasets (${items.length})` : "No matching datasets"}
        </h2>
        <DatasetsList items={items} />
      </section>
      {!query.trim() && selectedType === "All Types" && selectedAccess === "All Access" && <DatasetTypes />}
    </>
  )
}
