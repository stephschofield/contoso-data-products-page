"use client"

import { useCatalogParams } from "@/hooks/use-catalog-params"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { BookOpen, Code, Lightbulb, PlayCircle, Search, Server } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const topics = [
  { value: "getting-started", label: "Getting Started", icon: Lightbulb },
  { value: "resources", label: "Resources", icon: Server },
  { value: "tutorials", label: "Tutorials", icon: PlayCircle },
  { value: "api", label: "API Reference", icon: Code },
]

export function DocumentationBrowser({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(topics[0].value)
  const { query, update } = useCatalogParams()
  const [index, setIndex] = useState<string[]>([])
  const tabs = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function readHash() {
      const hash = window.location.hash.slice(1)
      const value = hash === "authentication" ? "api" : hash
      if (topics.some((topic) => topic.value === value)) {
        setActive(value)
        requestAnimationFrame(() => (document.getElementById(hash) ?? tabs.current)?.scrollIntoView())
      }
    }
    readHash()
    window.addEventListener("hashchange", readHash)
    return () => window.removeEventListener("hashchange", readHash)
  }, [])

  // Include the mounted, inactive panels in documentation searches as well.
  const indexTabs = useCallback((node: HTMLDivElement | null) => {
    tabs.current = node
    if (!node) return
    setIndex(topics.map(({ value, label }) => {
      const content = node.querySelector(`[data-topic="${value}"]`)?.textContent ?? ""
      return `${label} ${content}`.toLowerCase()
    }))
  }, [])
  const terms = query.trim().toLowerCase().split(/\s+/)
  const results = topics.filter((_, i) => terms.every((term) => index[i]?.includes(term)))

  function select(value: string, focusResults = false) {
    setActive(value)
    update({ q: "" }, value)
    if (focusResults) {
      tabs.current?.focus()
      tabs.current?.scrollIntoView()
    }
  }

  return (
    <>
      <div className="bg-contoso-blue text-white">
        <div className="container px-4 py-16 md:py-24">
          <div className="max-w-3xl mx-auto">
            <h1 className="flex flex-wrap items-center gap-2 mb-4 text-3xl sm:text-4xl md:text-5xl font-bold">
              <BookOpen className="h-6 w-6" /> Documentation
            </h1>
            <p className="text-lg md:text-xl mb-8">Explore Azure resource deployment examples and guides.</p>
            <form role="search" className="relative max-w-xl" onSubmit={(event) => {
              event.preventDefault()
              if (query.trim() && results.length) select(results[0].value, true)
            }}>
              <input
                type="search"
                aria-label="Search documentation"
                placeholder="Search documentation..."
                value={query}
                onChange={(event) => update({ q: event.target.value }, "")}
                className="w-full bg-white px-5 py-4 pr-12 rounded-lg text-gray-900"
              />
              <button aria-label="Open first result" className="absolute right-0 top-0 p-4 text-gray-600">
                <Search className="h-6 w-6" />
              </button>
              {query.trim() && (
                <div className="mt-2 rounded-lg bg-white text-gray-900 p-3">
                  <p role="status">{results.length ? "Matching sections" : "No matching sections"}</p>
                  {results.map((topic) => (
                    <button type="button" key={topic.value} className="block py-2 underline" onClick={() => select(topic.value, true)}>
                      {topic.label}
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      <div className="container px-4 py-12 [overflow-wrap:anywhere] [&_a]:whitespace-normal [&_a]:h-auto">
        <Tabs value={active} onValueChange={select} ref={indexTabs} tabIndex={-1}>
          <TabsList className="grid w-full h-auto grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 mb-8">
            {topics.map(({ value, label, icon: Icon }) => (
              <TabsTrigger key={value} value={value} className="gap-2 py-3 px-1">
                <Icon className="h-4 w-4" />
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {children}
        </Tabs>
      </div>
    </>
  )
}
