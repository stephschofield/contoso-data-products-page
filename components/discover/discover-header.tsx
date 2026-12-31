import { Search } from "lucide-react"

export function DiscoverHeader({ query, onChange }: { query: string; onChange: (query: string) => void }) {
  return (
    <div className="bg-contoso-blue text-white">
      <div className="container px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Data Products Across Your Organization</h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Find, explore, and request access to valuable data assets to power your insights and decisions.
          </p>

          <form
            role="search"
            className="relative max-w-xl mx-auto"
            onSubmit={(event) => {
              event.preventDefault()
              document.getElementById("results")?.focus()
            }}
          >
            <input
              type="search"
              aria-label="Search data products and datasets"
              value={query}
              onChange={(event) => onChange(event.target.value)}
              placeholder="Search for data products, datasets, or metrics..."
              className="w-full bg-white px-5 py-4 pr-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button type="submit" aria-label="Show results" className="absolute right-0 top-0 p-4 text-gray-600">
              <Search className="h-6 w-6" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
