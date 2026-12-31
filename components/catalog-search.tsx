import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CatalogLink } from "@/components/catalog-link"

export function CatalogSearch({ label, query, onChange }: {
  label: string
  query: string
  onChange: (query: string) => void
}) {
  return (
    <div className="mt-6 flex flex-wrap justify-between items-center gap-3">
      <form
        className="relative w-full max-w-md"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          document.getElementById("results")?.focus()
        }}
      >
        <Input
          type="search"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          aria-label={label}
          placeholder={label}
          className="w-full pl-11 text-base"
        />
        <button type="submit" aria-label="Show results" className="absolute left-0 top-0 p-2.5 text-gray-600">
          <Search className="h-5 w-5" />
        </button>
      </form>
      <CatalogLink href="/help#publishing" className="text-sm underline">How to publish</CatalogLink>
    </div>
  )
}
