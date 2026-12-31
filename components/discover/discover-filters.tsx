"use client"

import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Filter, ChevronDown } from "lucide-react"

const departments = [...new Set(products.map((product) => product.department))].sort()
export const sorts = ["Most Popular", "Recently Updated", "Name (A-Z)", "Relevance"]

interface FilterProps {
  excluded: string[]
  toggle: (value: string) => void
  sort: string
  onSort: (sort: string) => void
  includeDatasets: boolean
}

export function DiscoverFilters({ excluded, toggle, sort, onSort, includeDatasets }: FilterProps) {
  function option(value: string) {
    return (
      <DropdownMenuCheckboxItem
        key={value}
        checked={!excluded.includes(value)}
        onCheckedChange={() => toggle(value)}
        className="capitalize"
      >
        {value}
      </DropdownMenuCheckboxItem>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Filter{excluded.length > 0 && ` (${excluded.length})`}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64 max-h-[min(75dvh,var(--radix-dropdown-menu-content-available-height))] overflow-y-auto">
          <DropdownMenuLabel>Access Level</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {option("public")}
          {option("restricted")}
          {includeDatasets && option("private")}
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Product department</DropdownMenuLabel>
          {departments.map(option)}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <span>Sort: {sort}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {sorts.map((label) => (
            <DropdownMenuCheckboxItem key={label} checked={sort === label} onCheckedChange={() => onSort(label)}>
              {label}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
